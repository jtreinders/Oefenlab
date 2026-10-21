# Uitgevoerde controles — fase 38

Basis voor oplevering: main `2fdbe4bb8aa4eb73a9f81e9e2907780a70c2902a`, inclusief PR #63 en #65. De audit begon op `1e25875`; de centrale definities en Rekenlab-productiecode verschillen niet tussen deze bases. Alle wijzigingen van deze PR blijven in `overdracht/`. Geen leerlingopslag is geopend of aangepast.

| Controle | Werkelijk resultaat | Betekenis / grens |
|---|---|---|
| Individuele inhoudelijke review | 162 vaardigheden en 44 families; zeven criteria per skill, twintig bestaande koppelingen | Handmatige analyse met controleerbare notities, geen officiële didactische certificering |
| `controleer_fase38.py` | 162/44/20, negen voorstellen, 45 tiers, 21 onafhankelijke rekenvoorbeelden; twee redactionele woordvoorbeelden apart | ID-/bron-/CSV-/hashconsistentie, eindige bewijssets en bereikbaarheid per voorgestelde tier, lokale links. Geen generator- of leerlingtest |
| Bestaande `controleer_ontwerp.py` | 162/44, 342 voorkennisrelaties, 327 bronlinks, 52 ankers, twintig bindings, 2592 CSV-cellen; Draft 2020-12 geslaagd | Structuur/schema, niet het bewijs van de didactische noodzaak van iedere pijl |
| Bestaande `test_ontwerp.py` | 12/12 geslaagd | Negatieve datatests behouden |
| Bestaande `model.test.mjs` | 70/70 geslaagd, opnieuw op de bijgewerkte main | De hoofdmatrices testen 20.000 v1- en 43.000 v2-parametersets; aanvullende checks tellen niet als extra unieke gevallen. Inclusief G1/G2/G3, bestaande correctheid, routering, profiel D/H, herhaling, herstel, exports en eerste-feitregels |
| Huidige-vraaginventarisatie | 4300 gegenereerde metadatarecords: 20 skills, 43 varianten × vijf tiers × twintig seeds | Onderbouwing van de crosswalk, niet als 4300 onafhankelijke wiskundige bewijsgevallen geteld |
| Losse PR-65-suite | 8/8 geslaagd; hoofdloop 23.750 generatorgevallen, orakel en gedeelde corrector | Niet actief; eigen varianten/tiers. Zie [recente codecontrole](recente-getalbegrip.md) voor beperkingen en aanvullende checks |
| `tools/controleer.py` | 76 HTML-bestanden, 36 onderdelen, acht vakken: geslaagd | Op bijgewerkte main uitgevoerd |
| Bestaande `tools/browsertest.py` | 61 pagina's in orde; twee bekende Schakelingenlab-meldingen op 390 px | Uitgevoerd via geïnstalleerde Edge met dezelfde assertions. Pagina 565/613 px bij 390 px; buiten deze scope. Browserrun op `1e25875`; de bijgewerkte main verandert geen sitebestand |
| Wijzigings-/behoudcontrole | Alleen documentatie, bronlocator en bijbehorende hash; 162 definitierecords ongewijzigd | Geen productie-, resultaatcontract-, voortgangs-, Rekenhuis- of andere appwijzigingen |

## Reproduceren

Vanuit de repositoryroot, met Python 3 en Node:

```text
python overdracht/rekenlab-fase38/controleer_fase38.py
python overdracht/rekenlab-vaardighedenbank-ontwerp/controleer_ontwerp.py
python -m unittest discover -s overdracht/rekenlab-vaardighedenbank-ontwerp -p test_ontwerp.py
node --test bronnen/rekenlab/tests/model.test.mjs
node --test bronnen/rekenlab/getalbegrip/tests/getalbegrip.test.mjs
python tools/controleer.py
python tools/browsertest.py
```

Voor de optionele schema-check is `jsonschema` nodig; zonder pakket meldt de bestaande checker expliciet dat alleen die stap ontbreekt. Hier is de reeds aanwezige jsonschema 4.23.0 via een externe PYTHONPATH gebruikt; geen dependency in deze PR toegevoegd. Node is uit de gebundelde runtime gebruikt. De browsercontrole gebruikte bestaande Playwright 1.64.0 en Edge; alleen executablekeuze en begrensde navigatietime-outs waren lokaal geconfigureerd, niet de repo-assertions of pagina's. De lokale runlog en wrapper zijn geen nieuwe repositorybestanden.

## Nog niet uitgevoerd

De voorgestelde **12.000 geïntegreerde 1a-generatorgevallen**, nieuwe sessieprofielen, versie-2.1.0-replay en browsermatrix zijn een acceptatieplan voor de latere code-PR. Er is nu geen 1a-integratie gemaakt. Resultaten uit eerdere PR's of de losse PR-65-suite zijn geen vervanging daarvan. Er is geen klassentest, leerlingonderzoek of empirische kalibratie uitgevoerd. Plaatsingen, bewijsminima en tiers blijven voorlopige eigen keuzes.

De CI-resultaten voor deze documentatie-PR worden bij de PR vermeld. De ene PR wordt niet automatisch gemergd of gepubliceerd; de volgende implementatiestap wacht op expliciet akkoord.
