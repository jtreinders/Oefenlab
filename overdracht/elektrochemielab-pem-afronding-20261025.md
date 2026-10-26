# Accu en PEM-brandstofcel — afronding PR #205

## Resultaat en scope

PR #205 blijft gericht op `codex/elektrochemielab-integratie-fase7` (PR #201). De actuele integratiebranch, inclusief de al gemergede Daniellcel-PR #206, is zonder conflicten gemerged in de werkbranch. Alle Daniellcel-bestanden en bijbehorende artifacts zijn identiek aan de integratiebranch. Geen wijzigingen in `site/`, gedeelde bestanden, workflows of hosting; geen merge naar main en geen publicatie.

De bestaande zeven uitlegstappen, vijf begripsvragen, drie voorspelvragen, reactie-opbouw, vrije reactie-invoer, vierstapsberekening en navigatie blijven aanwezig. De bestaande rekenkernen zijn behouden.

## Vormgeving en chemie

- Nieuwe zelfstandige `energiebronnen-design.css`, met bestaande Oefenlab-stijlen, lokale fonts en tokens. Zijbalk, tabbladen, panelen en bediening sluiten aan op de Daniellcel.
- SVG-doorsnede met materiaalgradients, metalen behuizing, gasverdeelkanalen, poreuze elektroden, katalysatorlagen en een getextureerd polymeermembraan. De voorstelling is kwalitatief, niet op schaal.
- H₂ komt links binnen bij de anode; O₂ rechts bij de kathode; H₂O verlaat de kathodezijde. Vijf afzonderlijke animatiepaden; elektronen uitsluitend langs de buitenkring, protonen tussen de katalysatorzijden door het PEM.
- Pauze/hervatten, reset naar beginsituatie en 1×, 0,5×/1×/2×, pauze bij verborgen document en initieel/live reduced motion. Verminderde beweging toont statische deeltjes en schakelt afspelen uit.
- Gebalanceerde halfreacties en totaalreactie staan ook als leesbare HTML onder de afbeelding. Deeltjesaantallen en animatiesnelheden geven geen kwantitatieve stoichiometrie of stroomsterkte weer.
- Generieke batterij/accu krijgt geen specifieke materiaalreacties of ionenanimaties toegeschreven. De procestermen anode/oxidatie en kathode/reductie blijven juist, zowel bij ontladen (−/+) als opladen (+/−). De figuur toont steeds links de oxidatieplaats; de toelichting benoemt dat de fysieke elektroden bij opladen van procesnaam wisselen. De externe belasting wordt bij opladen een voeding.
- Vrije reactiefeedback benoemt H/O-atoomaantallen en een vervolgstap, ladingsbalans of verkeerde richting/deeltjes. Onveilige of extreem grote coëfficiënten worden afgewezen; gehele coëfficiënten 1–10000 worden ondersteund. Parser blijft bewust beperkt tot H₂/O₂/H⁺/e⁻/H₂O; spaties rond scheidende plustekens zijn verplicht en in de instructie vermeld.
- Vrije invoer en rekenvelden hebben gekoppelde feedback, ✓/✗ en `aria-invalid`. Echte tabrollen, gekoppelde panelen, roving tabindex, pijltjes/Home/End en zichtbare 3px-focus toegevoegd.

## Daadwerkelijk uitgevoerde tests

| Controle | Resultaat |
| --- | --- |
| `node --test bronnen/elektrochemielab/*.test.mjs` | 10 testbestanden geslaagd |
| `node --test --test-isolation=none --test-reporter=tap bronnen/elektrochemielab/*.test.mjs` | 56 individuele tests geslaagd |
| Reactie-invoer | Alle vier gevraagde ASCII/Unicode-voorbeelden, evenredige coëfficiënten, andere volgorde, toestandsaanduidingen en herhaalde termen geaccepteerd; foutieve atoom-/ladingsbalans, richting, coëfficiënten en ontbrekende deeltjes afgewezen |
| Examenberekening | Alle vier tussenstappen, decimale komma, tweecijferige afronding, binnen/buiten ±1%, eenhedenfouten en ongeldige invoer gecontroleerd |
| `python bronnen/elektrochemielab/pem_browser.py` | Chromium bij 1440, 768 en 390 px; echte animatie/pauze/reset, tabbladen, alle uitlegstappen en begripsvragen, voorspellingen, reactie-opbouw, vrije invoer en berekeningen |
| Animatiesnelheid | Gemeten verplaatsing per 32 ms circa 1,20 / 2,40 / 4,80 SVG-eenheden bij 0,5× / 1× / 2× |
| Toetsenbord | Native select met Home/End/pijltjes, Tab, Space voor afspelen, Home voor tabwisseling en 3px-focus |
| Reduced motion en opslag | Initieel en live stoppen; bediening en navigatie werken met geblokkeerde localStorage |
| Axe | Geen WCAG 2 A/AA, 2.1 AA of 2.2 AA-overtredingen in de geteste oefenweergave op alle drie breedtes |
| Netwerk en lay-out | Geen externe requests, HTTP-fouten, JavaScript-fouten of horizontale overflow op de geteste breedtes |
| Daniellcel-regressie | `browser_smoke.py` en `browser_acceptance.py` geslaagd; onder meer 108 toestandcombinaties, alle werkvormen en animaties |
| `python3 tools/controleer.py` | 105 HTML-bestanden, alles in orde |
| `python3 bronnen/tests/audit-controles.py` | Geslaagd |
| Volledige `tools/browsertest.py` | 88 pagina’s in orde; uitsluitend twee bekende Schakelingenlab-overloopmeldingen uit AGENTS.md §10 |
| `git diff --check` | Geen witruimtefouten |

De browsercommando's gebruiken `/workspace/.oefenlab-venv/bin/python` en `/usr/bin/chromium`. De test vindt systeemchromium automatisch; `CHROMIUM_PATH` kan dit overschrijven. Axe is uitsluitend tijdelijk buiten de repo geïnstalleerd. Herhalen met `AXE_PATH=/pad/naar/axe.min.js python bronnen/elektrochemielab/pem_browser.py`. Geen dependencies toegevoegd aan de app.

## Screenshots en artifacts

De vijf screenshots komen uit de echte Chromium-DOM. De PEM-opnamen zijn gemaakt tijdens afspelen. Ze staan als duurzame PR-bestanden onder [screenshots/pem](../bronnen/elektrochemielab/screenshots/pem/README.md), inclusief machineleesbaar acceptatieresultaat en SHA256-controlesommen. Alle vijf geüploade PNG’s zijn via de geauthenticeerde GitHub Contents API opnieuw opgehaald en byte voor byte gecontroleerd. De repository is privé: bekijken/downloaden vereist bestaande GitHub-toegang. Anonieme raw-verzoeken leveren daarom 404; er is niets openbaar gemaakt. Zie ook `download-results.json`.

## Praktische grenzen

Geen echte iOS Safari-, touchapparaat- of handmatige screenreadertest uitgevoerd. Axe en Chromium vervangen die controles niet. De examencasus is een oefencasus met gegeven constante spanning/stroom en 100% faradisch rendement, geen simulatie van echte celkarakteristieken of een officiële examenopgave. Integratie en publicatie van de gehele leerroute blijven de verantwoordelijkheid van PR #201; die is hiermee niet vrijgegeven.

## Afhankelijkheden

Open PR's geïnventariseerd: #201 is de integratie; #206 is al daarin gemerged. #204 beschrijft kwaliteitswerk, #207 betreft enzymen. #195/#197/#198/#200 bevatten reeds gekopieerde voorgangers en worden niet apart gemerged. De overige open PR's hebben een andere scope. Controleer actuele refs opnieuw vlak vóór merge. Merge #205 uitsluitend naar de integratiebranch nadat lokale tests en CI groen zijn.
