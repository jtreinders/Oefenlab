# Rekenlab 4O · acceptatiematrix

## rk.g.025 — Breuken op een getallenlijn

Beide vormen beginnen met een ongemarkeerde lijn. De leerling kiest het
streepje zelf. De pijltjestoetsen, tikken en slepen bedienen hetzelfde
rooster. De tekstweergave geeft de ijkpunten en het aantal stappen. Het
kiezen of verplaatsen van het eigen punt geldt als invoer. Het openen
van een inhoudelijke hint telt als hulp.

| Tier | Plaatsen | IJken en plaatsen |
| --- | --- | --- |
| 1 | Plaats een echte breuk op een lijn van 0 tot 1. | Plaats een echte breuk op een fijner rooster en geef de waarde van één stap. |
| 2 | Plaats een onechte breuk op een lijn met 0, 1 en 2 als ijkpunten. | Plaats een gemengd getal boven 1 en geef de stapwaarde. |
| 3 | Plaats een gemengd getal op een lijn die bij een positief heel getal begint. | Plaats een onechte breuk vanaf een ander heel getal, geef de stap en herken een gelijkwaardige waarde. |
| 4 | Plaats een breuk met twee gebroken ijkpunten op afstand 1. | Leid de stap uit twee gebroken ijkpunten af en kies ook de gelijkwaardige waarde. |
| 5 | Plaats een breuk tussen gebroken ijkpunten die twee eenheden uit elkaar liggen. | Gebruik het hele interval van twee eenheden voor de stap en verbind de plaatsing met een gelijkwaardige waarde. |

G2 en G3 vragen zelfstandig bewijs uit beide vormen én van gelijkwaardigheid
vanaf tier 3. Een herkenopgave uit `b.recognize` kan alleen bewijs opleveren
voor die vaardigheid.

## rk.v.008 — Hoeveelheden schalen met een breukfactor

De rekenkern vergelijkt gehele kruisproducten. Het antwoord mag een exacte
breuk, gemengd getal, geheel getal of exact kommagetal zijn. De vormen gebruiken
hoeveelheden in meters of liters.

| Tier | Toepassen | Bepalen |
| --- | --- | --- |
| 1 | Bereken het eind bij halveren, gelijk houden of verdubbelen. Kies wat er met de hoeveelheid gebeurt. | Bepaal zelf de factor uit de twee hoeveelheden. |
| 2 | Bereken het eind met een breukfactor en interpreteer het effect. | Geef zowel de schaalfactor als het verschil met teken (eind min begin). |
| 3 | Bereken het eind met een niet-eenheidsbreuk of factor 1. Interpreteer de factor en beoordeel een optelfout. | Bepaal vanaf het oorspronkelijke eind de factor terug naar het begin. |
| 4 | Schaal een kommagetal exact. Interpreteer het effect en beoordeel een onterechte deling. | Geef de factor en het verschil vanaf een decimale beginhoeveelheid. |
| 5 | Schaal een rationale hoeveelheid en beoordeel de uitkomst die bij de omgekeerde factor hoort. | Geef van dezelfde twee rationale hoeveelheden de heen- én terugfactor. |

Een berekende eindwaarde bewijst het toepassen van een gegeven factor. Het
signaal voor zelfstandig bepalen vereist een ingevulde heenfactor. Het signaal
voor omkeren vereist een ingevulde terugfactor. In die opgaven verschillen de
heen- en terugfactor. Een antwoord uit
`b.quantity` blijft bewijs voor uitsluitend die vaardigheid.

## Controle en historische basis

- Het [onafhankelijke orakel](orakel.mjs) leidt oplossingen af uit de zichtbare
  taak. De [modeltests](integration.test.mjs) toetsen alle 20 cellen en ieder
  verplicht veld, inclusief één streepje verschil, een verkeerde stap,
  equivalente waarden, alle schaalrichtingen, ontbrekende en ongeldige invoer.
- De modellen toetsen hervatting met hintstatus, eerste antwoorden,
  verbeterpogingen, de G1-ondersteuningsroute, G2-dekking en G3 met een nieuw
  herhalings-ID. De browserproef voor Chromium en WebKit controleert de
  productiebediening op 390 en 1280 px via de bestaande mobiele suite.
- Vastgelegd uit `4fb604ce67b3a9b34d6c1589c0b752ba1073d699`, vóór de
  runtimewijzigingen. De 2.12.0-fixture bevat 76 registraties, 432.500
  vraagmodellen via SHA-256, 76 hervatbare sessies en de specifieke
  kommanotatiebeoordelingen van 4N. Het vervolg gebruikt generator 2.13.0.
