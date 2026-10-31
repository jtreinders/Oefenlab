# A4b.3 ronde 4 — wereldkaart, landschap en terug

31 oktober 2026 · Claude · branch `claude/weerlab-a4b4-integratie` (bouwt voort op #300).

## De leerlingroute

`wereld.html` → kies een locatie → **Onderzoek deze regio** → `wereld.html#regio=<id>` → getekend landschap met profiel → **← Terug naar de wereldkaart**.

| | |
|---|---|
| Amazone | ![](screenshots/atlas-amazone-1280.webp) |
| Sahara | [1280](screenshots/atlas-sahara-1280.webp) |
| Griekenland | [1280](screenshots/atlas-griekenland-1280.webp) |
| Canada | [1280](screenshots/atlas-canada-1280.webp) · [390](screenshots/atlas-canada-390.webp) |
| Groenland | [1280](screenshots/atlas-groenland-1280.webp) |
| Vergelijken (Griekenland winter ↔ Sahara) | [hele regiopagina](screenshots/atlas-vergelijk-1280.webp) |

## Ontwerpkeuze: het landschap staat in de atlas, niet in de A3-proef

ARCHITECTUUR.md §5 noemde eerst `index.html?proef=landschap&regio=…`. Die pagina is gebouwd rond de rekenkern: temperatuur, vocht, berghoogte, wind, procespijlen met gematigde ankers. In een regio rekent het model niet, dus die bediening zou daar niets doen. Dat mag niet ("geen bediening zonder gevolg"). Daarom:

- Het regionale landschap staat op de regiopagina van de atlas (`#regio=<id>`). Daar is geen enkele modelschuif.
- De tijdelijke route `?proef=landschap&scene=` uit ronde 2 is weer verwijderd. `app.mjs` en `style.css` zijn gelijk aan main; `illustratie.mjs` heeft alleen de ronde-1-parameter (scène optioneel, standaard gematigd).
- De link naar het gematigde voorbeeldlandschap blijft op de regiopagina, met de zin dat het model daar wel rekent, maar voor een algemeen voorbeeld.

## Wat de regiopagina heeft

- Het getekende landschap uit de scènegenerator, met label *Schematisch* en de afbakening van het profiel als onderschrift. Een melding "Het landschap wordt getekend…" zolang het bouwt; bij een fout blijft de tekst bruikbaar.
- **Zomer / Winter** bij Griekenland en Canada (knoppen met `aria-pressed`).
- **Lagen in het landschap** (ingeklapt): alleen lagen die in die scène iets tonen. Geen zeeschakelaar in de Sahara, geen wolkenschakelaar zonder wolken.
- **Begroeiing** en **De waterkringloop hier**: per proces "komt hier veel voor / zelden voor / hangt af van het seizoen / komt hier niet voor", met label *Schematisch*.
- **Vergelijk met een andere regio**: het tweede landschap en een tabel met klimaattype en neerslag (*klimaatgemiddelde*, met bron), wind, water en de processen die verschillen. Met de zin dat de landschappen niet op dezelfde schaal staan.
- Opslag in het bestaande `weerlab_v1.atlas`: gekozen seizoen per locatie, vergelijkingsregio en laagkeuzes. Onbekende waarden worden genegeerd; zonder opslag werkt alles.
- Kleine reparatie uit A4a: "37.75° N" → "37,75° N".

## Getest

- Snelle tests groen; `regio.mjs` nu 10 tests (nieuw: elke locatie heeft een landschap, seizoenen zomer → winter, alleen zinvolle laagschakelaars, elke processtatus heeft een tekst).
- Gematigd landschap opnieuw byte-gelijk (21 lagen).
- Browser (1280 en 390): alle vijf regiopagina's laden zonder fouten en zonder horizontaal scrollen; gewone pagina, proef en wereldkaart ongewijzigd foutloos.
- Route in de browser: kaartlaag aanzetten → Griekenland kiezen → Onderzoek deze regio → Winter → laag Begroeiing uit → vergelijken met Sahara (tweede landschap en 10 tabelrijen) → herladen (winter en Sahara blijven) → Terug (kaartlaag en gekozen locatie behouden). Ongeldige regio gaat naar de kaart. Geblokkeerde opslag: landschap laadt. Toetsenbord op 390 px: Enter op Winter wisselt het seizoen.

## Niet getest of nog open

- De bestaande atlasbrowsertest (`wereld-browser.py`) en de A3-matrices: horen bij deze wijziging, kunnen 's nachts. In `wereld-browser.py` is de controle op de oude zin "nog geen regionale simulatie" vervangen door "geen simulatie" (regel 33); verder ongewijzigd.
- Geen procespijlen in het regionale landschap (de ankers staan klaar in de profielen). Eerst beoordeling door JT.
- Geen regionale oefenvragen; de tabs Uitleg · Oefenen · Vrij proberen gaan zoals in A4a terug naar de kaart. Regionale opdrachten horen bij A4c.
- Telefoon: het landschap is een overzicht van ± 200 px hoog; inzoomen per deel bestaat nog niet.
