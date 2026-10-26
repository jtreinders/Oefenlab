# Kwaliteitsstatus van Oefenlab-onderdelen

## Betekenis

- **Geen label:** bestaand onderdeel zonder expliciete kwaliteitsstatus. Dit betekent niet automatisch dat het formeel is goedgekeurd.
- **Bèta:** bruikbaar, maar inhoud, didactiek, ontwerp of techniek worden nog verbeterd.
- **Proefversie:** experimenteel; nog niet volledig gevalideerd voor zelfstandig leerlinggebruik.

De status is een afzonderlijk veld `kwaliteitsstatus` in `site/onderdelen.js` met waarde `beta` of `proefversie`. Het bestaande veld `soort` (spel, simulatie, leerpad) blijft ongewijzigd. Een ontbrekende status krijgt geen zichtbaar label, ter bescherming van de huidige site. Voor nieuw toegevoegde onderdelen geldt vanaf nu als redactionele afspraak: standaard `beta`, tenzij expliciet anders beoordeeld. Dit is nog geen automatische validatie in CI.

## Toekenningen 25 oktober 2026

- Proefversie: Waterlab, Boerenlab Sahel, Boerenlab Groningen, Ecosysteemlab en Rekenhuis.
- Bèta: alle vijf bestaande onderdelen met vak-id `wiskunde`: Vergelijkingen oplossen, Geodriehoek, Koershoekmeter, Vlakke figuren en Kwadratische vergelijkingen.
- De gebruiker noemt 'Rekenlab'. Dat is momenteel geen afzonderlijke catalogustegel; **Rekenhuis** is voorlopig als proefversie gemarkeerd omdat de beschrijving al aangeeft dat het de eerste proefversie is. De Rekenmachinehelpdesk is niet gewijzigd. Als met 'Rekenlab' een andere app wordt bedoeld, moet de status daarvan afzonderlijk worden vastgelegd.

## Vrijgavecriteria

1. Inhoudelijke juistheid: opgaven, oplossingen, feedback, berekeningen en grensgevallen gecontroleerd.
2. Didactiek: niveau, instructie, opbouw en foutfeedback passend voor leerlingen.
3. Functioneel: navigatie, reset, voortgang, toetsenbord en foutafhandeling werken.
4. Visueel: samenhangende vormgeving, mobiel en 200% zoom bruikbaar.
5. Toegankelijkheid: labels, focus, contrast, semantiek en waar relevant schermlezercontrole.
6. Regressie: relevante geautomatiseerde tests groen; echte apparaten waar nodig handmatig gecontroleerd.
7. Expliciete goedkeuring door beheerder voordat het label wordt verwijderd.

## Vervolgadvies

Voeg later een CI-cataloguscontrole toe die alleen toegestane statuswaarden accepteert en bij nieuwe catalogusonderdelen een status vereist. Maak daarnaast een periodieke kwaliteitsreview van bestaande ongelabelde onderdelen; geen automatische massale heretikettering zonder beoordeling.

## Kwaliteit van uitleg- en informatiepagina's

De kwaliteit van een uitlegpagina wordt **apart** beoordeeld van de bijbehorende app. Een Bèta-app kan een gecontroleerde uitleg hebben, en een vrijgegeven app kan een uitleg hebben die nog moet worden aangevuld.

Gebruik voor uitlegpagina's de interne statussen **gecontroleerd**, **in ontwikkeling** en **nog te beoordelen**. Deze statussen worden voorlopig in de kwaliteitsinventarisatie vastgelegd en **niet** als automatisch label op de homepage getoond. Een subtiele melding 'Deze uitleg wordt nog aangevuld' mag op een aantoonbaar onvolledige uitlegpagina, maar pas na inhoudelijke beoordeling.

### Acceptatie uitlegpagina

- Feitelijke juistheid, consistente Nederlandse vaktaal en passend schoolniveau.
- Leerdoelen, begrippen en stapsgewijze voorbeelden zijn begrijpelijk en toetsbaar.
- De uitleg helpt daadwerkelijk bij het werken met de bijbehorende applicatie, inclusief de knoppen, opdrachten en feedback.
- Mobiel leesbaar, toetsenbordbedienbaar en bruikbaar met vergroting; afbeeldingen hebben zinvolle alternatieven.
- Links naar applicatie, homepage en eventuele bronnen werken; geen dode of verwarrende routes.
- Een beoordelaar tekent de controle expliciet af met datum en eventuele resterende punten.

### Inventarisatie en afbakening

De bestandsnamen `info.html` en `leren.html` zijn mogelijke uitlegpagina's, maar niet de enige: uitleg kan ook geïntegreerd zijn in `index.html` of een app. Daarom is alleen zoeken op bestandsnaam onvoldoende. Maak eerst een **volledige inventarisatie op basis van de actuele GitHub-tree**, en beoordeel vervolgens per pagina de feitelijke inhoud. Deze inventarisatie is **nog niet uitgevoerd**; er worden geen pagina's op basis van aannames als gecontroleerd aangemerkt.

Voor elke gevonden pagina noteren: pad, bijbehorende app, type uitleg (zelfstandig/geïntegreerd), status, datum laatste controle, beoordelaar, concrete tekortkomingen en link naar verbeter-PR. Wijzig bestaande URL's niet alleen om de bestandsnaam te standaardiseren.

### Nieuwe pagina's

Nieuwe uitlegpagina's beginnen met status **nog te beoordelen**, totdat de inhoud is gelezen. Zodra inhoud actief wordt opgebouwd is de status **in ontwikkeling**. **Gecontroleerd** vereist de volledige acceptatiecheck. Een uitlegstatus wijzigt nooit automatisch de status van de app.
