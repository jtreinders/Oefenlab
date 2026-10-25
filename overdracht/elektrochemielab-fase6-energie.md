# Elektrochemielab — fase 6: energiedichtheid en rendement

## Opgeleverd op de ontwerpbranch
- `bronnen/elektrochemielab/energiekern.mjs`: onafhankelijke berekeningsfuncties voor energieconversies, energiedichtheid per massa en volume, rendement en ketenrendement.
- `bronnen/elektrochemielab/energiekern.test.mjs`: testcases voor eenheden, grenswaarden, dubbele omzetting, afronding en ongeldige invoer.
- `bronnen/elektrochemielab/energie-prototype.html`: drie werkvormen met vijf rekenopgaven en een vrij uit te proberen rendementsketen.

## Vakinhoudelijke afspraken
- Houd **soortelijke energie** (MJ/kg) gescheiden van **volumetrische energiedichtheid** (MJ/L).
- Energieomrekening: 1 kWh = 3,6 MJ.
- Rendementen zijn dimensieloos bij vermenigvuldigen: 65% × 45% = 0,65 × 0,45 = 29,25%.
- De voorbeelden gebruiken zelfgekozen opgavegegevens, niet de werkelijke energiedichtheid van commerciële accu's. Maak geen ongecontroleerde claims over actuele techniek.
- Geen verliesberekeningen buiten gegeven data of specifieke simulatieclaims.

## Technische controles
In een directe JavaScript-uitvoering gecontroleerd:
- energie per massa 2,5 MJ / 5 kg = 0,5 MJ/kg;
- energie per volume 12 MJ / 4 L = 3 MJ/L;
- ketenrendement = 0,2925 (rekenkundige precisie volgens floating-point);
- syntaxis van het inline UI-script zonder importregel.
Een test is aangepast om bij decimale vermenigvuldiging een tolerantie toe te passen.

**Nog niet uitgevoerd:** de officiële Node-testrunner, GitHub-CI, echte browser- en mobiele test, toetsing aan alle leerboekvoorbeelden, toegankelijkheidsreview.

## Afhankelijkheden
Het werk in deze PR is een zelfstandige fase-6-prototypebranch, gebaseerd op actuele main. PR #195 en #197 zijn afzonderlijke onvoltooide prototypes. Integreer pas na review, tests en aanpassing aan de gedeelde site-stijl. **Geen wijziging in `site/` of bestaande labs.**
