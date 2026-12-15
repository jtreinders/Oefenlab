# Controle en beelden · Fiets- en spoorwegtechniek

[Overdracht Fietstechnieklab](../../overdracht/fietstechnieklab.md) · [Overdracht Spoorwegtechnieklab](../../overdracht/spoorwegtechnieklab.md)

## Browserbeelden

De overzichtsbeelden combineren uitsneden uit Chromium. Ze tonen alle zestien proeven in de leerlingroute. De bediening staat op de twee volledige pagina-opnamen.

| Beeld | Inhoud |
| --- | --- |
| [Acht fietsproeven](beelden/fietsproeven.jpg) | Van de ketting naar de krachten op de fiets en het hoogteprofiel. |
| [Acht spoorproeven](beelden/spoorproeven.jpg) | Van de stroomafnemer naar de wiel-railverbinding, de wissel en de treinopvolging. |
| [Desktop · derailleur](beelden/desktop.jpg) | Bediening naast het bewegende kettingpad. |
| [Telefoon · luchtrem](beelden/telefoon.jpg) | Gestapelde indeling, met leidingdruk op vier plekken na het begin van de remming. |

## Gerichte tests

```sh
node --test bronnen/fiets-spoorwegtechniek/model.test.mjs
python3 tools/controleer.py
python3 -m http.server 3000 --directory site
# Tweede terminal, met Python Playwright en Chromium
python3 bronnen/fiets-spoorwegtechniek/browser.py --screenshots /tmp/mobiliteit-beelden
```

- **26 modeltests geslaagd.** Basisstanden, alle invoergrenzen afzonderlijk en de uitlegstanden van zestien modellen. Extra controles voor vermogensbalans, grip, remweg, wind, energiebalans op de fietsrit, overbelaste spoorvoeding, drukopbouw en lossen, veringsrespons, vaste wisselligging tijdens passage en opvolging op de fictieve lijn. Ook 288 gegenereerde vragen over 16 proeven × 3 niveaus × 6 vragen.
- **Chromium 156 geslaagd.** Desktop (1440 en 1280 px), met touch gesimuleerde tablet (768 px) en telefoons (390 en 320 px). Alle 48 combinaties van proef en werkvorm doorgelopen. Verder meetgrafieken, zoom en componentuitlichting, pneumatisch remmen, wisselpassage, beweging en pauze, stapbediening, een volledige hbo-oefenronde, behoud van vrije instellingen en actieve oefeninvoer, voortgang na herladen, toetsenbordtabs, geblokkeerde opslag en twee axe-proeven zonder ernstige of kritieke meldingen. De desktopproef registreerde geen scriptfouten, HTTP-fouten of verzoeken naar andere domeinen.
- **Repositorycontrole geslaagd.** Eén bestaande labstijlmelding over de pauzeknop in Stereolab. De twee nieuwe pagina’s geven geen waarschuwingen.

De browserproeven draaien met een Chromium-weergave en gesimuleerde touch. Safari/WebKit, echte apparaten en een handmatige schermlezerronde staan open. Controleer de vakinhoud met leerlingen en docenten vóór het kwaliteitslabel wordt verwijderd.
