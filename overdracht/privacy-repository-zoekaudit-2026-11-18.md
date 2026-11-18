# Privacy-audit — repositorybrede zoekcontrole

Datum: 18 november 2026. Onderzocht: GitHub-codezoekindex van `jtreinders/Oefenlab` beperkt tot `site/`, plus rechtstreeks gelezen actuele bestanden van `main`.

**Methodebeperking:** de GitHub-codezoekindex liep bij het onderzoek achter op `main` (resultaten verwezen naar een eerdere commit). Aantallen zijn dus **indexaantallen, geen volledig gevalideerde telling van de huidige checkout**. Zoektermen herkennen geen dynamisch geconstrueerde aanroepen of verzoeken via externe libraries. Een browser- en hostingcontrole blijft verplicht.

## Repositorybrede zoekresultaten

| Zoekterm | Bestanden in GitHub-zoekindex | Betekenis |
| --- | ---: | --- |
| `localStorage` | 146 | Veel labs gebruiken of noemen lokale browseropslag; individuele doelen nog classificeren |
| `sessionStorage` | 1 | Straling |
| `indexedDB` | 2 | Rekenhuis storage-fence |
| `document.cookie` | 0 | Geen indexmatch; **niet** hetzelfde als bewezen cookievrij |
| `XMLHttpRequest` | 0 | Geen indexmatch |
| `sendBeacon` | 0 | Geen indexmatch |
| `WebSocket` | 0 | Geen indexmatch |
| `EventSource` | 0 | Geen indexmatch |
| `serviceWorker` | 0 | Geen indexmatch |
| `fetch(` | 7 | Relatieve gegevensbestanden/catalogi en versiecontrole; zoekindex kan aanroepen missen |

## In actuele `main` gecontroleerde voorbeelden

- `site/rekenen/start/start.js` leest en schrijft `localStorage` voor de voorkeur of uitleg al is gezien.
- `site/wiskunde/rekenhuis/browser/app.js` probeert `window.localStorage` te openen.
- `site/wiskunde/rekenhuis/browser/ontvangst.js` verwerkt een oefenresultaat via `localStorage`.
- `site/wiskunde/rekenhuis/storage-fence.mjs` gebruikt `indexedDB.open` voor opslagcoördinatie. Dit is niet automatisch bewijs van opslag van persoonsgegevens.
- `site/natuurkunde/straling/index.html` schrijft de ingevoerde toegangscode naar `sessionStorage` (`straling-toegang`). **Behandel de toegangscode als toegangsgegeven** en onderzoek of deze werkwijze voldoet aan de beoogde afscherming. Wijzig Straling niet zonder afzonderlijke toestemming.
- `site/afbeeldingen/bibliotheek.js` en `site/afbeeldingen/media.js` laden de afbeeldingencatalogus via `fetch`.
- `site/natuurkunde/schaal-universum/sterren3d.js` laadt een relatief JSON-gegevensbestand via `fetch`.
- `site/homepage.js` vraagt op jtreinders.nl het relatieve `versie.json` op.

## Beoordeling privacytekst

De huidige disclaimer is op dit punt **niet aantoonbaar onjuist**: hij vermeldt dat sommige onderdelen browsergegevens bewaren en dat hostinglogs kunnen bestaan. Maak geen claim dat Oefenlab geen cookies gebruikt of geen gegevens verwerkt zonder een echte runtime- en hostingcontrole.

## Openstaande verificatie

1. Draai `python3 controles/privacy/inventariseer.test.py` en `python3 controles/privacy/inventariseer.py > privacy-inventaris.json` in een volledige actuele checkout; vergelijk met de zoekindex.
2. Classificeer per lab welke sleutels worden opgeslagen, waarvoor, hoelang en of er leerlinggegevens in voorkomen.
3. Controleer browseropslag en netwerkverkeer op representatieve pagina's, inclusief externe bronnen en cookies uit HTTP-responses.
4. Vraag de hostingbeheerder naar access/errorlogs, IP-adressen, bewaartermijnen en eventuele analytics.
5. Controleer Straling-toegangsbeveiliging en auteursrecht in een afzonderlijke, expliciet geautoriseerde taak.
6. Werk pas daarna de privacyverklaring bij en sluit #99 pas na verificatie.
