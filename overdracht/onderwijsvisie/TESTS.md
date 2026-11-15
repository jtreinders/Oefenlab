# Testresultaten — onderwijsvisie

15 november 2026. Getest op de volledige wijziging van PR #488, gebaseerd op
main `8ea82456`. Geen echte hostingpublicatie uitgevoerd.

| Controle | Resultaat |
|---|---|
| Inventaris alle HTML onder site/ | 188 beoordeeld; 155 geplaatst, 33 onderbouwde uitzonderingen |
| Browserregressie component | 155/155 geslaagd op 1280, 768, 390 en 320 px (620 pagina-/viewportcombinaties) |
| Precies eenmaal, direct onder h1 | Geslaagd op alle geplaatste pagina's; juiste geometrie en geen overloop van de component |
| Exacte centrale tekst | Motto en alle drie alinea's gecontroleerd; geen tekstkopieën in HTML |
| Native bediening | Standaard dicht; Enter opent, spatie sluit; vraagteken opent; summary sluit |
| Toegankelijkheid | Toegankelijke naam via browser-ARIA; native expanded-status; zichtbaar focusontwerp; vraagteken 44×44 px |
| Opnieuw laden script | Geen tweede registratie/component of fout |
| Ingebedde balansmethode | Geen tweede zichtbaar motto in iframe |
| App-rooktest met touchcontext, 390 px | 155 pagina's, 362 werkvormwisselingen; geen JavaScript- of consolefouten; motto blijft eenmaal bestaan |
| Bestaande appcode | Inline scripts en scriptreferenties op alle 155 pagina's vergeleken met main; ongewijzigd buiten componentreferentie/expliciete templateplaats |
| Algemene controle | `python3 tools/controleer.py`: 188 HTML-bestanden, alles in orde |
| Bron/output | Toetslab, vlakke figuren, Stoffenlab, Weerlab, NaSk, Amfolyten, Buffers, taallabs, Grammaticalab-deellabs, Hefbomen: geslaagd |
| Bouwregressies | Toetslab 10, Stoffenlab 5, Weerlab 6 tests geslaagd |
| Rekenlab | Snelle suite geslaagd; bron-/browserbouw `--check` geslaagd |
| Rekenhuis | 101 modeltests geslaagd; browserbouw `--check` geslaagd |
| Grammaticalab | Bestaande snelle tests geslaagd |
| Waterlab / Procentenlab | 11 modeltests geslaagd |
| Ecosysteemlab | Herbouw bytegelijk aan site-uitvoer |
| JavaScript-syntax / diff | `node --check site/gedeeld/onderwijsvisie.js` en `git diff --check` geslaagd |

## Reproduceren

Start vanuit de repositoryroot een lokale server:

```sh
python3 -m http.server 8000 --directory site
```

In een tweede terminal (Playwright als bestaand testgereedschap beschikbaar):

```sh
node bronnen/tests/onderwijsvisie.cjs
node bronnen/tests/onderwijsvisie-apps.cjs
```

Optioneel `CHROMIUM_PATH=/usr/bin/chromium` voor de geïnstalleerde browser.
Een andere basis-URL kan als eerste argument mee. De tests vereisen geen npm
of browserbibliotheek in de gepubliceerde website. De tests bewaken ook dat
iedere nieuwe HTML-pagina een inventarisbesluit krijgt; geen hard gecodeerd
aantal sitepagina's.

De componenttest schrijft alleen een tijdelijk rapport onder `/tmp/`.
De app-rooktest bedient uitsluitend werkvormtabs en de bestaande Boerenlab-
startknop. Opslag bestaat alleen binnen de tijdelijke browsercontext.

## Gevonden en opgelost

- De eerste PR zocht automatisch naar een h1: vervangen door expliciete tags.
- Vraagteken uit de eerste PR was te klein: bedieningsvlak nu 44×44 px.
- Letterlijke backslash-n in twee pagina's hersteld.
- Klimaatatlas gebruikte een inline h1 waarvan de regelbox met het motto
  overlapte: alleen die titel staat nu block met fit-content, in bron en site.
- Rekenmachine onderschepte Enter op de shadow host: alleen Enter/spatie blijven
  binnen de component; app-sneltoetsen buiten de component blijven intact.
- Boerenlab heeft een bestaande welkomstmodal: de test doorloopt deze via
  Begin/Verder spelen, zonder de modal of app te veranderen.

- GitHub vond een Toetslab-bouwafwijking die in de lokale samenvatting was gemist:
  de canonical-injectie verwachtte CSS direct vóór `</head>`. De builder gebruikt
  nu alleen het afsluitende head-element als anker. Een regressietest bewaakt
  canonical én component samen; bron/output zijn daarna opnieuw gecontroleerd.

## Beperkingen

Browsercontroles uitgevoerd met de aanwezige headless Chromium, inclusief
responsive viewports en een touchcontext. Geen fysieke tablet/telefoon,
Safari/WebKit, NVDA of VoiceOver getest. De ARIA- en toetsenbordproeven zijn
geautomatiseerd; visueel zijn onder meer homepage, Stoffenlab mobiel,
Engelse literatuur en Practicum elektriciteit bekeken. De volledige bestaande
app-browsersuites en alle denkbare oefen-/antwoordroutes zijn niet lokaal
herhaald; de bestaande appcode is ongewijzigd, snelle modeltests en gerichte
werkvormrooktests zijn uitgevoerd. Geen leerlingpraktijktest vereist voor deze
technische wijziging.

## Vrijgave

Lokale technische beoordeling: **GO voor de beschreven plaatsingen en bewuste
uitzonderingen**, mits de relevante GitHub-controles op de uiteindelijke
PR-commit slagen en main nog actueel is. Publicatie is niet gestart. Status van
CI en eventuele merge staan in de PR en in de oplevering; overgeslagen checks
zijn op zichzelf geen bewijs van een geslaagde controle.
