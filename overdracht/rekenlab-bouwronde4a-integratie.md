# Rekenlab bouwronde 4A — integratie naar 40 vaardigheden

Datum: 25 oktober 2026. Basis: GitHub-main
`f6a38058840ad8517906bec8176ea0000236d176`.
Voorgangers #175 en #178 zijn op 25 oktober gemergd. De laatste relevante
PR-runs zijn geslaagd: #175 Controle en zip; #178 Controle en zip,
Rekenlab proefversie en Rekenhuis-koppeling. De integratie staat op een eigen
branch en wordt als één afzonderlijke PR aangeboden.

## Werkende app en bronroute

De bestaande app bevat nu 40 actieve vaardigheden. Module **Verhoudingen** bevat
`rk.v.001` Verhoudingstaal en referentiegrootheid, `rk.v.002` Gelijkwaardige
verhoudingen, `rk.v.003` Verhoudingstabellen schalen en `rk.v.004` Eenheidswaarde
berekenen. Elk doel heeft vijf voorlopige tiers en twee varianten.

De vier canonieke makers uit `bronnen/rekenlab/bouwronde4a/` zijn ongewijzigd.
`runtime.mjs` sluit hun presentatie en metadata aan op de bestaande generator.
De zelfstandige ontwerp-API blijft 0.1.0; die is geen productiesessieversie.
De bestaande bronbouw spiegelt nu 28 bestanden; de browserbouw levert 46
JavaScript-modules. Productie gebruikt dezelfde bootstrap, moduleworker en
`.js`-imports. Geen bouwstap op de webserver en geen externe productiedependency.

De registry, generatorfaçade en versiecohorten zijn uitgebreid. Er is geen tweede
adaptieve engine, planner of corrector. `adaptive.mjs`, opslagherstel, resultaat-
schema 1.0, bezorging en alle Rekenhuis-productiebestanden zijn ongewijzigd.
Workflows, hosting, gedeelde sitebestanden en publicatie zijn ongewijzigd.

## Leerlingbediening

Verhoudingstaal en gelijkwaardigheid hebben echte keuzeknoppen. Tabellen hebben
een caption, rijhoofden en per ontbrekende cel een gelabeld veld. Bij schaalstappen
staat expliciet dat de leerling de factor invult; twee onbekenden volgen de
rijvolgorde. Eenheidswaarde heeft twee afzonderlijke gelabelde velden, inclusief
de gevraagde eenheden. Beide waarden worden door de bestaande sequence-controle
beoordeeld; een los eindantwoord is onvoldoende.

De velden laten exacte breuken en kommagetallen toe. `inputmode="text"` houdt op
mobiel ook de breukstreep bereikbaar; een decimaal toetsenbord biedt die niet
betrouwbaar. Enter gaat naar het volgende veld en controleert vanuit het laatste.
Conceptinvoer wordt afzonderlijk per questionId bewaard, hersteld bij herladen en
gewist met Opnieuw. Die conceptopslag levert geen voortgang of bewijs.

De bestaande Hint-knop geeft drie oplopende hints. De hintstatus overleeft herstel.
Foutfeedback geeft een concrete vervolgstap; bij herhaalde conceptuele fouten
blijft het een vermoeden. Verbeteringen wijzigen het eerste antwoord niet.
De uitleg bevat een voorbeeld van deel-deel/deel-geheel, een tabel en eenheidswaarde.
Visueel gecontroleerd op 390 px: [verhoudingstabel](rekenlab-bouwronde4a-integratie/verhoudingstabel-390.png)
en [eenheidswaarde](rekenlab-bouwronde4a-integratie/eenheidswaarde-390.png).

## Inhoudelijk bewijs en G1/G2/G3

Iedere opgave heeft uitsluitend haar eigen primaire skill-ID in `evidenceSkills`.
Er komt geen credit voor `b.quantity`, een ander verhoudingsdoel of niet-actieve
bankvaardigheid. De vier doelen krijgen geen harde voorkennisroute: een fout in
referentie, schaalfactor of eenheidsrichting bewijst geen tekort aan tafels,
breuken of optellen. De bestaande lagere ondersteuning en zelfstandige hercheck
blijven beschikbaar. G1/G2/G3-drempels zijn niet versoepeld.

G2 vereist per nieuw doel minimaal zes verschillende relevante inhoudsgevallen,
twee essentiële structuren en de bestaande zelfstandigheids-, variant- en
recentheidscriteria. Alleen zelfstandig juiste eerste antwoorden tellen.

| Doel | Essentiële structuren |
| --- | --- |
| rk.v.001 | de relatie kiezen; de referentiegroep aanwijzen |
| rk.v.002 | een gelijke verhouding kiezen; een afwijkende verhouding aanwijzen |
| rk.v.003 | tabelwaarden berekenen; de schaalfactor bepalen |
| rk.v.004 | waarde per beginhoeveelheid; waarde per eindhoeveelheid |

De makerspecifieke tiernamen blijven als conceptuele descriptor aanwezig.
Een tierlabel of andere verhaalnaam is geen extra dekkingsstructuur. Voor .004
volgt dekking de werkelijk gevraagde richting, ook wanneer tier 5 de variantnaam
omkeert. Twee ingevulde waarden bewijzen geen waargenomen mentale strategie.
G3 vereist nieuwe zelfstandige herhalingsantwoorden; eerste beheersingsfeiten
blijven eenmalig, ook na verlies en herwinnen van actuele beheersing.

## Historische voortgang en versiebesluit

De ongewijzigde main is eerst getest: 200/200 bestaande modeltests geslaagd.
Daarvóór zijn 227.500 volledige 2.3.0-opgaven en 36 actieve saves vastgelegd in
`bronnen/rekenlab/tests/fixtures/v23-compat.json`. Baseline-SHA staat in de fixture;
de digest is `ace445b65242ab167ae1e23beea14a34a1ee938baf362a3a51658fc23e51fe53`.
Dezelfde parameters zijn na integratie opnieuw gegenereerd en bytegelijk bevonden.
Alle 36 saves zijn hersteld en tot tien antwoorden afgerond op 2.3.0.
De eerdere historische fixtures en regressies zijn eveneens behouden.

Pas na de geslaagde bestaande regressie is **2.4.0** gekozen voor nieuwe sessies.
Oude sessies blijven op 1.0.0, 2.0.0, 2.1.0, 2.2.0 of 2.3.0, met hun eigen
cohort, seeds en variantlijsten. Nieuwe doelen worden voor oude versies afgewezen.
De inhoudelijke afrondplanner voor rk.g.038 blijft ook in nieuwe sessies actief.
Opslagschema 1 en resultaatcontract 1.0 veranderen niet.

## Testen en herhalen

Het uitvoerlog staat in [testresultaten](rekenlab-bouwronde4a-integratie/testresultaten.txt).
Alle lokale controles zijn geslaagd: Rekenlab 248/248, Rekenhuis 72/72,
80.000 zelfstandige makeropgaven plus 80.000 geïntegreerde verhoudingsopgaven.
De bestaande algemene Rekenlab-browsermatrix telt 407 gevallen plus 60 aanvullende
leesgevallen. Verhoudingen telt 320 gevallen en 16 volledige reeksen; decimalen
704 gevallen en 16 reeksen, verdeeld over Chromium en WebKit. De bestaande
mobiele startproeven, 80 antwoordvormproeven, feedbackbrowserproef en echte
Rekenhuis-keten met drie opslagfoutscenario's zijn geslaagd. Algemene controle:
105 HTML-bestanden; algemene browsercontrole: 88 pagina's in orde, uitsluitend
de twee bekende Schakelingenlab-scrollwaarschuwingen.

In de bestaande feedbackbrowserproef is een timingrace hersteld: de test las bij
lege invoer nog de vorige melding, omdat beide teksten hetzelfde fragment bevatten.
Hij wacht nu op de geregistreerde antwoordverwerking; de productcode is daarvoor
niet gewijzigd. De volledige proef is daarna geslaagd.

De eerste GitHub-CI-poging op `64eaf9e` keurde na 320 geslaagde gevallen
vier lokale JSON-downloads af als externe verzoeken. WebKit 1.47 rapporteert die
als `blob:http://127.0.0.1:8103/...`; lokaal WebKit 1.57 deed dat niet. De
netwerkbewaking in de verhouding- en decimalenproef vergelijkt nu de echte origin.
Lokale blobs zijn toegestaan, externe hosts en externe blobs blijven afgewezen.
Dit verandert uitsluitend testclassificatie; de productiecode is ongewijzigd.
De aanvullende mobiele hertest en definitieve CI-uitkomst staan bij de PR.

De modelverzamelaar importeert zowel de nieuwe makersuite als de runtimeproeven.
De bestaande browser-language-suite start daarna browser-ratios; de bestaande
GitHub-workflow hoeft daarvoor niet te veranderen.

```sh
node --test bronnen/rekenlab/tests/model.test.mjs
node --test bronnen/rekenhuis/tests/model.test.mjs
python3 bronnen/rekenlab/bouwronde1a/bouw.py --check
python3 bronnen/rekenlab/bouw-browser.py --check
node bronnen/rekenlab/tests/browser.cjs
node bronnen/rekenlab/tests/browser-mobile.cjs
node bronnen/rekenlab/tests/browser-language.cjs
node bronnen/rekenlab/tests/browser-decimals.cjs
node bronnen/rekenhuis/tests/browser-phase5b.cjs
python3 tools/controleer.py
python3 tools/browsertest.py
```

Lokaal Node 24 gebruikte `--test-isolation=none` om alle afzonderlijke tests
zichtbaar te rapporteren. Playwright en browserbinaries zijn testafhankelijkheden
buiten de repository. Chromium 154 en WebKit build 2227 worden gebruikt voor de
appregressies; de algemene Python-browsercontrole gebruikt haar eigen Chromium.
Voor WebKit zijn ontbrekende Debian-bibliotheken lokaal uitgepakt. De generieke
hostvalidatie is overgeslagen nadat een echte WebKit-start en paginaproef werkte;
de browserproeven zelf zijn niet overgeslagen. Geen systeem- of workflowwijziging.

## GO/NO-GO en grenzen

**GO voor technische integratie** wanneer alle hieronder vastgelegde lokale
regressies en de verplichte PR-checks op de definitieve commit groen zijn.
Een rode check, historisch verschil of onopgeloste regressie betekent NO-GO voor
merge. Controleer actuele main en open afhankelijkheden opnieuw vóór een merge,
volgens AGENTS.md. Geen handmatige of versnelde publicatie.

**Geen breed didactisch GO of normering.** De voorlopige tiers zijn geen leerjaar-,
1F-/2F- of automatiseringsnorm. De bestaande formele fase-3A-observatiepunten
D01–D05 blijven open waar ze niet afzonderlijk zijn afgetekend. Deze ronde claimt
geen nieuwe leerlingproef, fysieke touchapparaten, Safari, Firefox of aparte
schermlezerproef. Omgekeerde eenheden en hogere tiers vragen docentbeoordeling.
De expliciete integratieopdracht geldt als scopeakkoord voor deze implementatie;
zij vervangt die ontbrekende onderwijsobservaties niet.
