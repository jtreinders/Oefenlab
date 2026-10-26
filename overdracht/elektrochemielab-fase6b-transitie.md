# Elektrochemielab – energietransitie (fase 6b)

**Status:** prototype in `bronnen/`, niet geïntegreerd of gepubliceerd.

## Bestanden
- `bronnen/elektrochemielab/transitiekern.mjs` – zes uitlegstappen, functies voor omzettingsrendement, uitstoot per hoeveelheid en het vergelijken van scenario's; controle op de opbouw van argumentaties.
- `bronnen/elektrochemielab/transitiekern.test.mjs` – zelfstandige testgevallen.
- `bronnen/elektrochemielab/transitie-prototype.html` – Uitleg, Oefenen en Vrij proberen.

## Leerdoelen uit H18
In deze module staan elektriciteitscentrale/STEG, verminderen van CO₂-uitstoot, energiebronnen en energiedragers en onderbouwde keuzes centraal. Het prototype biedt zes uitlegstappen en een fictieve casus: beide routes hebben 100 MJ invoer; route A levert 60 MJ nuttig bij 8 kg CO₂, route B 45 MJ nuttig bij 3 kg CO₂. Dus A rendement 60% en 0,133 kg CO₂ per nuttige MJ, B 45% en 0,0667 kg CO₂ per nuttige MJ. Cijfers zijn verzonnen, niet representatief voor echte technologie.

## Controle
Directe JavaScript-evaluatie en syntaxcontrole van de HTML-module zijn uitgevoerd. Uitkomsten voor beide routes en 65% × 45% zijn gecontroleerd. De volledige Node-test, browsercontrole, vakinhoudelijke review en toegankelijkheidstest zijn **nog niet uitgevoerd**.

De open argumentatierubric test alleen aanwezigheid van vier onderdelen. Deze kan de *inhoudelijke juistheid* niet betrouwbaar automatisch beoordelen; communiceer dit duidelijk aan leerlingen. Zorg vóór vrijgave voor een docentvoorbeeld of expliciete beoordelingscriteria.

## Resterende stappen
- Inhoudelijke validatie met de boekpagina's en vakdocent; vooral technische STEG-uitleg en CO₂-reductieroutes moeten voldoende diepgang krijgen.
- Koppeling van de losse prototype-onderdelen aan één samenhangende leerroute en aan gedeelde `site/`-vormgeving.
- Uitbreiding met open examengerichte opgaven, foutanalyse, visuele kwaliteit en responsiviteit.
- `node --test`, repositorycontrole en browsertests daadwerkelijk uitvoeren.
- Geen productiepublicatie voordat alle eerdere PR-afhankelijkheden zijn verwerkt.


## Vervolg: interactieve waterstofketen (oktober 2026)
- Onafhankelijke kern `waterstofketen.mjs`: elektriciteit → elektrolyse → opslag/transport → brandstofcel → elektromotor, naast een rechtstreeks elektrische accuroute.
- Gegeven rendementen zijn fictieve didactische waarden: 70%, 90%, 50%, 90% versus 80% voor een samengevoegde accuroute. Bij 100 MJ input resteert 28,35 respectievelijk 80 MJ. Dit zijn **geen praktijk- of actuele duurzaamheidsclaims**.
- De energieverliezen per stap worden fysisch consistent berekend, verliezen verdwijnen niet maar vertegenwoordigen niet-nuttige omzettingen; CO₂, infrastructuur, productie en grondstoffen blijven buiten het model.
- UI in `transitie-prototype.html`: leerling wijzigt invoer en staprendementen, ziet twee reeksen energiebalken en verlies per stap; toegankelijkheid via tekstuele waarden en foutfeedback.
- Regressietest `waterstofketen.test.mjs` toegevoegd. Browseracceptatie en volledige Node-tests nog niet uitgevoerd; geen publicatie.
