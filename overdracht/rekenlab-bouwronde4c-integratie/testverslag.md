# Technisch testverslag — Rekenlab 4C, PR #246

Gecontroleerde basis: main `b13870e8aaf70ce49d56935455955116973d41ac`. Werk uitsluitend op de bestaande integratiebranch `codex/issue-230-procentintegratie`, voortgezet vanaf PR-head `672059333ecd4e6b13cea0f681b83d552fd07f9c`. Eindcontrole op 27 oktober 2026; de bewaarde uitgebreide Chromium-basisregressie is van 26 oktober op dezelfde relevante code. Geen handmatige publicatie.

Nieuwe sessies gebruiken **2.6.0**, met **47 actieve vaardigheden**. Alleen `.009`–`.013` worden toegevoegd. **`rk.v.008` blijft inactief**; `.006` krijgt geen tweede registratie naast `b.quantity`. De bestaande corrector, parser, adaptieve engine en resultaatcontract 1.0 blijven leidend.

## Definitief uitgevoerde reken- en compatibiliteitscontroles

| Controle | Uitslag | Bewijs |
| --- | --- | --- |
| Volledige Rekenlab-modelsuite | 271/271 geslaagd; geen skips | [uitvoer](resultaten/rekenlab-model.txt) |
| Zelfstandige 4C-makers + volledige Rekenhuis-modelsuite | 134 + 82 = 216/216 geslaagd; geen skips | [uitvoer](resultaten/makers-en-rekenhuis-model.txt) |
| Zelfstandige 4B-bronregressie | 105/105 geslaagd; geen skips | [uitvoer](resultaten/4b-bronregressie.txt) |
| Onafhankelijke 4C-bronvragen | 260.000; alle 130 tier/variant/structuurcombinaties | [uitvoer](resultaten/makers-en-rekenhuis-model.txt) |
| Foutpatronen en keuzelabels | 540.000 foutpatronen afgewezen; 470.000 opties gecontroleerd | dezelfde makersuite |
| Reproducties en contextwissels | ieder 260.000, exact gecontroleerd | dezelfde makersuite |
| Onafhankelijke geïntegreerde 4C-vragen | 100.000, vijf tiers en beide varianten per doel | [runtime-uitvoer](resultaten/rekenlab-model.txt) |
| Historische generatoren 1.0.0 t/m 2.5.0 | 1.225.000 volledige vraagmodellen exact gelijk aan bevroren hashes | [runtime-uitvoer](resultaten/rekenlab-model.txt) |
| Nieuwe beheersingsbonnen en permanente bonus | Alle vijf nieuwe IDs echt beheerst, verloren en herbeheerst; ieder één beheersingsbetaling; correcte permanente bonus en ontdubbeling | [uitvoer](resultaten/procenten-beheersingsbeloning.txt) |
| Historische sessies | 143 opgeslagen fixturegevallen volledig afgerond, herstel na ieder antwoord; contract 1.0 | dezelfde runtime-uitvoer |
| Herkomst nieuwe 2.5.0-fixture | 257.500 vragen én 42 saves opnieuw exact opgebouwd uit de oorspronkelijke main-commit | [herkomstbewijs](resultaten/baseline-herkomst-met-saves.txt) |

De 143 savegevallen omvatten meerdere historische fixturepakketten; dit is geen claim van 143 unieke leerlingen. De generatorcontrole dekt alle ondersteunde historische versies, vaardigheden, tiers en varianten met de vastgelegde seedmatrices. Dit is geen uitputtende controle van alle mogelijke 32-bit seeds. De zelfstandige BigInt-orakels lezen uitsluitend publieke tekst/keuzelabels en importeren geen generator, corrector of rationale productkern.

De 2.5.0-hash is `cab599b8535c685d588b03410bd79df661ecf2d9aed88ea48bebb7409c3439e3`. De oude fixturebestanden zijn niet vernieuwd. Historische sessies blijven hun oorspronkelijke generatorversie gebruiken; de 40- en 42-doelencohorten blijven gesloten voor de nieuwe procentvaardigheden.

G1/G2/G3 zijn gecontroleerd: ondersteuning op een lagere tier, spreiding van inhoud/structuur, concrete foutfeedback, drie hintlagen, herladen, verbeteren zonder overschrijven van het eerste antwoord, beheersingsverlies/herbeheersing, uitgestelde herhaling en behoud van het eerste beheersingsfeit. Er komt geen beheersingscredit bij voor overlappende oude doelen. Hulp, een verbetering, een herhaalde inhoudssleutel of alleen een lagere tier zijn onvoldoende voor zelfstandig beheersingsbewijs.

## Browser- en distributiecontroles

| Controle | Uitslag | Bewijs |
| --- | --- | --- |
| Nieuwe 4C-matrix | 400 gevallen; 16 echte reeksen van tien; Chromium én WebKit op 375/390/430/1280 px | [Chromium](resultaten/procenten-browser-chromium.txt), [WebKit](resultaten/procenten-browser-webkit.txt); [eerdere volledige run](resultaten/procenten-browser.txt) |
| Uitgebreide Chromium-basisregressie | 407 + 60 aanvullende gevallen; G1/G2/G3, touch, toetsenbord, oude sessies en workers | [uitvoer](resultaten/rekenlab-basisbrowser.txt) |
| Bestaande 4B-matrix | 160 gevallen; 16 echte reeksen van tien, beide browsers en alle vier breedtes | [mobiele ingang](resultaten/browser-mobile.cjs.txt) |
| Taal en bestaande 4A-matrix | 80 invoerproeven plus 320 gevallen en 16 echte reeksen; beide browsers | [uitvoer](resultaten/browser-language.cjs.txt) |
| Bestaande kommagetallenmatrix | Alle 704 gevallen en 16 reeksen gecontroleerd; 544 in de gecombineerde run, resterende 160 WebKit-desktopgevallen apart geslaagd | [eerste deel](resultaten/kommagetallen-voor-tijdslimiet.txt), [WebKit 1280](resultaten/kommagetallen-webkit-1280.txt) |
| Volledige Rekenhuis-browserregressie | Zes suites exit 0, inclusief echte koppeling, transactiefouten, permanente bonus en saves 1–5 | [suite](resultaten/rekenhuis-suite.txt) |
| Volledige sitebrowsertest | 96 pagina's in orde; alleen twee bekende Schakelingenlab-scrollwaarschuwingen uit AGENTS.md | [uitvoer](resultaten/volledige-sitebrowser.txt) |
| Algemene repositorycontrole | 113 HTML-bestanden; alles in orde | [uitvoer](resultaten/repositorycontrole.txt) |
| Bron-/distributiecontrole | 40 bronbestanden, 58 Rekenlab-browsermodules, 39 Rekenhuis-browsermodules gelijk | [bronbouw](resultaten/bronbouw.txt), [browserbouw](resultaten/browserbouw.txt), [Rekenhuis](resultaten/rekenhuis-browserbouw.txt) |

De procentenmatrix gebruikt de echte bootstrap en .js-worker, ook op een server met opzettelijk onjuiste .mjs-MIME. Zij controleert alle vijf tiers en beide varianten, gelabelde meer-veldantwoorden, kiezen/invullen via touch en toetsenbord, geen horizontale overloop, hints over herladen, fout + verbetering, eerste-antwoordbewijs en afgesloten reeksen. Geen consolefouten, 404's of externe verzoeken.

De gemengde reeks met één hulpantwoord en één aanvankelijk fout antwoord eindigt op 48 munten inclusief 25 startmunten. Het foute eerste antwoord blijft fout, de verbetering staat apart en het hulpantwoord/foute antwoord worden niet als zelfstandig bewijs opgeslagen. Een volgende volledig correcte reeks verdient 30 munten. Export/import van resultaatcontract 1.0, herladen en herhaalde ontvangst geven geen dubbele beloning. Een geforceerd mislukte Rekenhuis-opslag geeft pas na geslaagd herstel de beloning. Geblokkeerde Rekenlab-opslag laat oefenen toe met een zichtbare opslagmelding.

De brede mobiele ingang, aanvullende taal/getalbegrip/kommagetallen/verhoudingsregressies en de Rekenhuis-browsersuite leveren hun afzonderlijke eindstatus in [browser-suite](resultaten/browser-suite.txt), [mobiele ingang](resultaten/browser-mobile.cjs.txt) en [Rekenhuis-suite](resultaten/rekenhuis-suite.txt). Iedere vereiste combinatie is afgerond met geslaagde assertions. De eerste gecombineerde kommagetallenrun werd door de lokale 600-secondenlimiet beëindigd (exit 124) nadat 544 combinaties waren afgerond. De resterende 160 WebKit-1280-gevallen en twee reeksen zijn volledig apart herhaald met exit 0. Dat is een herstelde uitvoeringsonderbreking, geen afgezwakte test of overgeslagen combinatie. De mobiele ingang roept ook de 4B- en 4C-matrices aan; de 4C-matrix is daarnaast afzonderlijk volledig uitgevoerd.

Browseromgeving: Node 24.19.0, Playwright 1.62.1, Chromium 154.0.8037.57 en WebKit 26.5, Linux met touch/viewport-emulatie. Zie [versies](resultaten/browser-versies.txt) en de [omgevingsuitleg](README.md). Geen fysieke telefoons of schermlezer getest. De bestaande GitHub-workflows gebruiken hun eigen Node-/Playwright-versies en blijven ongewijzigd.

## Bevindingen en correcties

1. `.010` kon op tier 5 een deel-overig-sleutel registreren terwijl de tekst deel-geheel gebruikte. De maker is hersteld: de deel-overig-route heeft twee bestaande positieve groepen; de deel-geheel-route behoudt vragen boven één geheel. Een nieuwe regressie controleert de zichtbare relatie, niet alleen de dekkingsmetadata. Alle bron- en browserdistributies zijn opnieuw gegenereerd en gecontroleerd.
2. Bestaande tests hadden nog actuele-productieasserties voor 42 vaardigheden/2.5.0. Die zijn bijgewerkt naar 47/2.6.0. De historische versieasserties en de exacte oude hashes blijven intact. Een bewaarde tussenrun met drie dergelijke oude testvoorwaarden staat [hier](resultaten/rekenlab-model-voor-testactualisatie.txt); de definitieve volledige run slaagt 271/271.
3. De screenshotreview vond een onterechte instructie “procentgetal zonder %” bij de hoeveelheidvelden van .011/.013. Die zin verschijnt nu uitsluitend bij .010/.012, waar een procentgetal gevraagd wordt. De 100.000 geïntegreerde orakelgevallen controleren ook deze antwoordvormgrens. De volledige model- en procentenbrowsermatrix zijn na de tekstcorrectie opnieuw uitgevoerd.
4. De 4C-browseringang start de beide volledige engines parallel, met gescheiden lokale poorten en doorgifte van een eventuele foutstatus. De gezamenlijke ingang is aanvullend op 390 px getest: 100 gevallen en vier reeksen groen. De standaardmatrix behoudt alle vier schermbreedtes. De lokale testservers gebruiken een ruimere verbindingswachtrij; de app en de assertions blijven gelijk.
5. Het gedeelde onafhankelijke verhoudingsorakel herkent nu ook procentvragen in gemengde reeksen. De oude rekenorakels blijven behouden. De nieuwe matrix is aangesloten op de bestaande mobiele CI-ingang, zonder workflowwijziging.

De [dekkings- en overlapreview](dekking-en-overlap.md) beschrijft de primaire denkhandeling, vereiste structuren en de grenzen van equivalent toegelaten notaties. Het [samenloopverslag](samenloop.md) behandelt de andere open PR's. Productcode van Rekenhuis, homepage, gedeelde bestanden, tools, workflows, hosting en secrets zijn ongewijzigd.

## Vrijgavegrens en advies per vaardigheid

| Doel | Technisch advies na geslaagde eindcontroles | Voorwaarde/grens |
| --- | --- | --- |
| rk.v.009 | GO | 100%-basis en honderdsten; uitsluitend eigen bewijs |
| rk.v.010 | GO | inclusief herstelde echte deel-overig-route; alle antwoordcomponenten vereist |
| rk.v.011 | GO | 100%-basis én deel; geen automatische b.quantity-credit |
| rk.v.012 | GO | basis én percentage; geen credit voor een andere deel-geheelvaardigheid |
| rk.v.013 | GO | hoeveelheid bij 1% én oorspronkelijk geheel; geen rk.v.007-credit |
| rk.v.008 | NO-GO voor activering | blijft buiten de productie-registry en browserkeuze |

Dit is technische acceptatie voor de integratie naar 47 vaardigheden. D01–D07, leerlingproef, psychometrische onafhankelijkheid en formele 1F/2F-normering blijven open. Het historische 40-doelenpakket is geen acceptatiebewijs voor 47 doelen.

**Lokaal eindadvies: technisch GO voor integratie naar 47 vaardigheden. Alle vereiste lokale combinaties en regressies zijn geslaagd; .008 blijft NO-GO voor activering.**

**Definitief vrijgaveadvies: NO-GO voor reviewvrijgave en merge zolang de vereiste GitHub-CI ontbreekt. PR #246 blijft concept.**

Op commit `6e26868187211d388513e5ce710404e9cf836939` zijn na vrijgave uit concept drie vereiste workflows onmiddellijk door GitHub gestopt, vóór enige teststap (`steps: []`):

- [Controle en zip, run 40494784879](https://github.com/jtreinders/Oefenlab/actions/runs/40494784879).
- [Rekenlab, run 40494785024](https://github.com/jtreinders/Oefenlab/actions/runs/40494785024).
- [Rekenhuis, run 40494784968](https://github.com/jtreinders/Oefenlab/actions/runs/40494784968).

Alle drie melden: “The job was not started because recent account payments have failed or your spending limit needs to be increased. Please check the 'Billing & plans' section in your settings”. Bewijs: [Rekenlab](resultaten/ci-rekenlab-annotaties.json), [algemene controle](resultaten/ci-controle-annotaties.json), [Rekenhuis](resultaten/ci-rekenhuis-annotaties.json). Dit zijn niet uitgevoerde CI-tests; de lokale groene resultaten vervangen die vereiste CI niet.

De PR is daarop teruggezet naar concept. Nodig voor vrijgave: de repository-eigenaar herstelt de GitHub Actions-betalings-/bestedingsblokkade; daarna de bestaande controles opnieuw op de definitieve PR-head laten slagen en actuele main/diff/afhankelijkheden hercontroleren volgens AGENTS.md. Er is geen billing-, workflow-, hosting- of secretwijziging uitgevoerd, geen controle omzeild, niet gemergd en niet handmatig gepubliceerd. De actuele status staat op [PR #246](https://github.com/jtreinders/Oefenlab/pull/246).

[Browserbeelden en toelichting](beelden/README.md). [SHA-256-manifest van de gecontroleerde productiebestanden](productiebestanden-sha256.json).
