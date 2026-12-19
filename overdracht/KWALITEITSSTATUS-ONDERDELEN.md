# Kwaliteitsstatus van Oefenlab-onderdelen

Het [kwaliteitsrapport van sessie 5](KWALITEITSRAPPORT-SESSIE-5.md) beoordeelt de huidige catalogus en geeft per route een vrijgaveadvies met bewijs.

Het [centrale kwaliteitsregister](KWALITEITSREGISTER.md) bevat per onderdeel het actuele advies, de beoordelingsgrond en de eerstvolgende actie. De [JSON-versie](kwaliteitsregister.json) is de bron voor de Markdown-weergave. GitHub Issues blijft de werkvoorraad. Het register legt kwaliteitsbevindingen en verwijzingen naar dat werk vast.

## Twee statussen op de tegel (besluit JT 10-12-2026)

| Status | Waarde in `site/onderdelen.js` | Betekenis |
| --- | --- | --- |
| In ontwikkeling | `ontwikkeling` | Het onderdeel is nog niet op kwaliteitsniveau. Er kan leerinhoud of functionaliteit ontbreken, of de inhoud is nog niet gecontroleerd. Nieuwe labs starten hier. |
| Zonder label | veld weglaten | Het onderdeel is op kwaliteitsniveau. JT haalt het label *In ontwikkeling* er zelf af. |

Proefversie en Bèta worden niet meer getoond. Op 10-12-2026 zijn alle Bèta-labs, alle Rekenlab-onderdelen en de meeste proefversies zonder label verdergegaan. Negen tegels met een proefversie zijn *In ontwikkeling* geworden: Proefjes en de twee Examentrainers (prioriteit P1 in het register) en de nog niet beoordeelde labs van 2 december (Elektromotoren, Bruggen en constructies, Chemisch evenwicht, Energie bij reacties, Spectrum van waterstof).

Het register hieronder gebruikt intern nog de oude vier adviezen (In ontwikkeling, Proefversie, Bèta, Zonder label). Lees een advies Proefversie of Bèta als *zonder label, met open verbeterpunten*. Het register is een momentopname van 30-11-2026 en is niet automatisch bijgewerkt.

### Oude indeling (tot 10-12-2026, voor het register)

| Status | Waarde | Voorwaarden |
| --- | --- | --- |
| In ontwikkeling | `ontwikkeling` | Essentiële functionaliteit of leerinhoud ontbreekt, of een wezenlijke tekortkoming verhindert voldoende zelfstandig leerlinggebruik. |
| Proefversie | `proefversie` | De kern is aanwezig en het concept kan worden uitgeprobeerd. Validatie is nog onvoldoende. |
| Bèta | `beta` | De kern werkt aantoonbaar en is verantwoord te gebruiken op het beoogde schoolniveau. |
| Zonder kwaliteitslabel | veld weglaten | Functionaliteit en inhoud zijn voldoende compleet en gecontroleerd. |

De afwezigheid van een label is op bestaande tegels een cataloguswaarneming. Formele vrijgave vergt een afzonderlijk besluit. Routes buiten de catalogus hebben geen cataloguslabel. Leg een gedocumenteerde ontwikkelstatus waar beschikbaar apart vast.

## Uniforme beoordeling

| Aspect | Beoordeel |
| --- | --- |
| Vakinhoud | Begrippen, modellen, berekeningen, antwoorden en animaties. |
| Inhoudelijke dekking | Volledigheid tegenover de beoogde leerdoelen. |
| Didactiek | Doelgroep, instructie, opbouw, begeleiding en feedback. |
| Vrij proberen | Werking, mogelijkheden en begrijpelijkheid. |
| Uitleg | Juistheid, volledigheid, voorbeelden en samenhang. |
| Oefenen | Omvang, variatie, kwaliteit en antwoordcontrole. |
| Oefentoetsen | Kwaliteit en doelendekking wanneer deze werkvorm of koppeling bij de scope hoort. |
| Techniek | Werking, foutafhandeling en stabiliteit. |
| Vormgeving | [LABSTIJL](../LABSTIJL.md) en de [ontwerpstandaard](ONTWERPSTANDAARD.md). |
| Mobiele bruikbaarheid | Leesbaarheid, bediening, responsiviteit en vergroting. |
| Toegankelijkheid | Toetsenbord, focus, contrast, semantiek en waar nodig schermlezer en alternatief voor beeld/interactie. |
| Testdekking | Beschikbare controles, daadwerkelijk uitgevoerde tests en versiegebonden resultaten. |
| Praktijkvalidatie | Gedocumenteerde ervaringen van docenten of leerlingen. |
| Onderhoudbaarheid | Bronbestanden, documentatie en reproduceerbaarheid. |

Gebruik **Voldoende**, **Deels voldoende**, **Onvoldoende**, **Niet beoordeeld** of **Niet van toepassing**. Leg de toepasselijkheid aan de hand van de werkvorm en leerdoelen vast. Baseer de status op de zwaarste toepasselijke tekortkomingen en de reikwijdte van het bewijs. Een kritiek vakinhoudelijk of technisch probleem kan zelfstandig doorslaggevend zijn. Gebruik P0 voor kritieke vakinhoudelijke of functionele fouten, P1 voor wezenlijke tekortkomingen voor leerlinggebruik, P2 voor relevante verbeteringen en P3 voor wensen of uitbreidingen. Registreer een bewijsgat afzonderlijk van een geconstateerd gebrek.

Bij bewijs noteer je de uitgevoerde controle, de codeversie en de reikwijdte. Gebruik een eerder resultaat na vergelijking van de geteste bestanden, de relevante afhankelijkheden en de test zelf. Documenteer wijzigingen en herhaal alleen het getroffen deel. Houd nieuwe controles, geldig bestaand bewijs en ontbrekend bewijs herkenbaar. Ontbrekende praktijkvalidatie is een afzonderlijke vervolgstap en vormt op zichzelf geen publicatie- of mergeblokkade ([AGENTS.md](../AGENTS.md)).

## Uitleg en informatie

Gebruik **Gecontroleerd**, **In ontwikkeling** en **Nog te beoordelen** als afzonderlijke uitlegstatussen voor zelfstandige pagina’s en geïntegreerde uitleg. Leg vindplaats, gekoppeld onderdeel, bewijs, datum en beoordelaar vast. **Gecontroleerd** vereist een expliciete aftekening van vakinhoud, niveau, leerdoelen, voorbeelden, bediening, mobiel gebruik, toegankelijkheid en relevante links. **In ontwikkeling** past bij aantoonbaar onvolledige of actief opgebouwde uitleg. Begin nieuwe uitleg met **Nog te beoordelen**.

Beoordeel het gevolg voor de labstatus op ernst en gebruikssituatie. Een ontbrekend voorbeeld in aanvullende uitleg heeft een ander effect dan een onjuiste instructie die nodig is voor elke oefening. Uitlegstatussen verschijnen alleen in het register. Een losse informatiepagina draagt geen lablabel.

## Nieuwe onderdelen en periodieke herbeoordeling

1. Identificeer de leerlingroute, doelgroep, doelen, gedeelde techniek en relevante werkvormen. Registreer afhankelijke deellabs, aparte uitleg en varianten bij het onderdeel.
2. Kies bij toevoeging een expliciete catalogusstatus op basis van de criteria. Leg de onderbouwing en ontbrekende controles vast. Gebruik **In ontwikkeling** zolang de kern ontbreekt en **Proefversie** zodra die gereed is voor een begrensde proef.
3. Herbeoordeel bij wijzigingen aan leerdoelen, modellen, antwoorden, bediening of gedeelde afhankelijkheden. Controleer periodiek de oudste adviezen, open P0/P1-bevindingen, databronnen en ongelabelde onderdelen. Vergelijk eerst met actuele main en open PR’s.
4. Werk de JSON-records en het bewijs bij. Genereer het overzicht met `python3 overdracht/kwaliteitsregister.py`. Draai `python3 overdracht/kwaliteitsregister.py --controle` voor consistentie en inventarisdekking. Een verschil met inmiddels gewijzigde catalogusdata vraagt actualisatie van de audit en blijft een handmatige signalering voor parallelle PR’s.
5. Leg voorgenomen labelwijzigingen aan JT voor. Voer goedgekeurde wijzigingen in een gerichte vervolg-PR door. Houd bewijs, labelwijziging en publicatiebesluit traceerbaar. Publicatie volgt het handmatige beleid in [AGENTS.md](../AGENTS.md).
