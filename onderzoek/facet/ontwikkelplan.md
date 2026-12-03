# Ontwikkelplan voor Toetslab

**GO onder voorwaarden** voor een eigen examenomgeving met eigen en expliciet herbruikbaar materiaal. Automatische productie-import van Facet-exameninhoud kan pas worden beoordeeld na schriftelijke toestemming en een pakketproef met aantoonbaar complete gegevens.

## Aansluiting op de repository

Oefenlab levert statische bestanden uit `site/`. Toetslab wordt ontwikkeld onder `bronnen/toetslab/`, met `src/engine.js`, de modellen en banken als bron en `build.py` als bouwstap naar `site/toetslab/`. De bank registreert met `TOETSLAB.add` een onderwerp, niveaus, leerdoelen en vragen. Het bestaande contract gebruikt onder andere `id`, `ld`, `type`, `q`, `p`, `ctx`, `fig`, `groep`, `familie`, `rtti`, `vaard` en `ftag`. Parametrische banken bewaren bij een afname een gegenereerde momentopname met seed en generatorversie. De motor selecteert op onder meer leerdoel en familie, gebruikt waar van toepassing een wisselende volgorde en houdt geschiedenis lokaal bij. [Bankformaat](../../bronnen/toetslab/src/banken/LEESMIJ.txt) · [Motor](../../bronnen/toetslab/src/engine.js) · [Bouwdocumentatie](../../bronnen/toetslab/BOUWEN.md)

| Model | Overname uit Toetslab | Aanvulling |
| --- | --- | --- |
| Vraag-ID en bron-ID | Bewaar bestaand `bankId` en `vraagId` als verwijzing. | Bron-ID en versie blijven onafhankelijk. Versies en splitsingen mogen een bestaand ID niet stilzwijgend overschrijven. |
| Vraaginhoud en bron | `q`, `ctx`, `fig` en contextgroepering gebruiken. | Referenties naar gedeelde bronnen, apart rechtenbewijs en toegankelijke beschrijvingen. |
| Interacties | `mc`, `mm`, `getal`, `woord`, `open`, `koppel`, `volgorde` en bestaande modellen hergebruiken waar gedrag overeenkomt. | Eigen adapters voor het neutrale formaat en nieuwe componenten voor ontbrekende interacties. |
| Scoring | Bestaande getalparser, expliciete toleranties, eenheden en open rubrics. | Scheid toetsinhoud van antwoorden en beoordeling. Een ontbrekend model geeft onbekende score. |
| Classificatie | `ld`, `rtti`, `moeilijkheid`, `vaard`, `ftag`. | Onderbouw OBIT en referentieniveaus apart. Bewaar p-waarde en discriminatie per populatie, methode en versie. |
| Examenafname | Lokaal oefenen en de bestaande presentatie- en feedbackcomponenten. | Vaste volgorde, onderdelen, terugkeerbeleid en tijd vastleggen. Docentaccounts, veilige inzendingen en analyse vragen een afzonderlijk architectuurbesluit. |

De Toetslab-banklabels zijn eigen codes voor niveauselectie. Bewaar een expliciete vertaaltabel met bronleerweg en syllabusversie. Eén catalogusvermelding kan meerdere leerwegen hebben. Ken een Facet-vraag geen bestaand leerdoel, niveaucluster of RTTI-label toe op basis van titel alleen.

## Bouwvolgorde

1. **Beproef het gegevensmodel.** Valideer de synthetische selectie-, getal-, rubric- en grafiekvoorbeelden. Definieer referentievalidatie voor IDs, vraagvolgorde, opties, scores en bronnen. Een onbekende beoordelingsregel stopt automatische beoordeling van het betrokken item.
2. **Maak een eenvoudige afname met eigen materiaal.** Start met een vaste sectievolgorde, tekst, keuze, getal en open tekst. Controleer toetsenbordbediening, smalle schermen, opslag en herstellen met synthetische pogingen.
3. **Probeer een ondersteunde import.** Gebruik een aantoonbaar herbruikbaar Cito-QTI-pakket of een door CvTE verstrekt Facet-pakket. Valideer namespace, manifest, media, interactions en scoring. Registreer per omzetting welk gedrag verloren gaat.
4. **Voeg interactieve onderdelen toe.** Prioriteer op gemeten frequentie, didactische waarde en toegankelijkheid. Gebruik aparte, eigen componenten voor grafieken, formule-invoer en schakelingen.
5. **Werk docentafname en analyse uit.** Beslis over hosting, rollen, bewaartermijnen en afscherming van antwoordmodellen. Scheid afnamegebeurtenissen en psychometrie van de vraaginhoud.

Het JSON-schema is een concept. JSON Schema controleert de structuur. Validatie van unieke IDs over objecten heen, verwijzingen, sommen van punten en inhoudelijke equivalentie hoort bij een volgende adapter. Importeer HTML of MathML in een eventuele speler alleen via een begrensde, geteste omzetting. Uitbreidingen bevatten declaratieve parameters voor een vooraf vertrouwde component.
