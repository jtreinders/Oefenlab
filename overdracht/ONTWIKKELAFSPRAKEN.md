# Ontwikkelafspraken Oefenlab — referentielabs en goedkeuring

Vastgelegd op 18 oktober 2026. Deze afspraken gelden voor alle toekomstige analyses, Codex-opdrachten en wijzigingen aan de website.

## 1. Referentielabs: behouden en als voorbeeld gebruiken

De eigenaar is het meest tevreden over:
- **Animatie Straling** (`site/natuurkunde/straling/`)
- **Stoffenlab** (`site/scheikunde/stoffenlab.html`)
- **Formulelab** (`site/scheikunde/formulelab.html`)
- **Reactielab** (`site/scheikunde/reactielab.html`)

Deze vier zijn **referentie-apps**, niet de eerste kandidaten voor herontwerp. Gebruik hun sterke punten als voorbeeld voor andere labs: didactische presentatie, interactie, uitstraling en bruikbaarheid. Kopieer niet blindelings vakspecifieke inhoud of bediening; beoordeel per lab welke patronen geschikt zijn.

**Niet zonder afzonderlijke, expliciete toestemming de referentielabs ingrijpend wijzigen, vereenvoudigen, restylen of vervangen.** Inhoudelijke fouten, toegankelijkheidsproblemen en beveiligingsproblemen mogen wel worden gemeld en als afzonderlijk voorstel voorgelegd, maar niet stilzwijgend aangepast.

Eerdere algemene aanbevelingen om deze vier labs te 'updaten' zijn **geen opdracht tot uitvoering** en hebben een lagere prioriteit dan verbetering van andere labs.

## 2. Toetslab: afbeeldingen lage prioriteit

De bestaande afbeeldingen in Toetslab hebben **geen prioriteit** voor verbetering of vervanging. Geen beeldredesign of beeldmigratie opnemen in de eerste ontwikkelrondes. Eventuele aantoonbare inhoudelijke fouten kunnen apart worden gemeld en voorgelegd, maar zijn geen automatische toestemming tot wijziging.

## 3. Verplicht goedkeuringsproces — per afzonderlijk lab

1. **Analyse:** lees de actuele bestanden op GitHub, bijbehorende overdracht en relevante leerdoelen. Geen codewijzigingen.
2. **Voorstel:** presenteer concrete, afgebakende werkpunten met reden, effect, risico en betrokken bestanden. Scheid noodzakelijk van optioneel.
3. **Akkoord 1 (scope):** de eigenaar keurt per lab en per wijzigingsgroep expliciet goed wat uitgevoerd mag worden. Geen akkoord = niet uitvoeren.
4. **Implementatie:** werk uitsluitend binnen de goedgekeurde scope, op een afzonderlijke branch. Behoud bestaande functionaliteit.
5. **Controle:** voer tests uit en lever een overzicht van gewijzigde bestanden en aantoonbare resultaten; maak een pull request zonder automatisch samenvoegen.
6. **Akkoord 2 (release):** pas na expliciete goedkeuring van de eigenaar mag de pull request naar `main` worden samengevoegd of de website worden gepubliceerd.
7. **Afronden:** werk overdrachtsdocument en werkpuntstatus bij; ga pas dan naar het volgende lab.

Dit geldt ook voor AI-assistenten, waaronder ChatGPT, Codex en Claude. Geen brede sitebrede refactor of autonome aanpassing van meerdere labs tegelijk zonder aparte toestemming.

## 4. Werkvoorraad en volgorde

- **Eerst:** NaSk Startlab; eerst analyse en voorstel, niet implementeren.
- **Daarna:** overige labs één voor één, in overleg met de eigenaar.
- **Referentielabs:** Straling, Stoffenlab, Formulelab en Reactielab behouden als voorbeeld; alleen gericht aanpassen na afzonderlijke goedkeuring.
- **Toetslab-afbeeldingen:** uitstellen; lage prioriteit.

Gebruik per lab een afzonderlijke GitHub Issue of vergelijkbare werkkaart met status: `Nog te beoordelen → Voorstel klaar → Goedgekeurd → In uitvoering → Ter controle → Afgerond`.

## 5. Reikwijdte van deze afspraak

Dit document is een **beleids- en procesafspraak**, geen opdracht om de websitecode te wijzigen. Voorstellen uit eerdere analyses zijn niet automatisch goedgekeurd.
