# Testverslag bouwronde 4B

Uitgevoerd op 25 oktober 2026, vanaf main
`cf158da643f9fe5eb64806d8d5d822c5049cf8ff`. Node 24.19.0 en Python 3.12.
Geen productiecode aangepast. De nieuwe suite draait afzonderlijk, expliciet
met `--test-isolation=none`; de bestaande workflows/verzamelaars zijn behouden.

## Exacte makercontrole

`node --test --test-isolation=none bronnen/rekenlab/bouwronde4b/tests/generatoren.test.mjs`

105 tests geslaagd. De volledige standaardrun gebruikt seeds 0–1999 per
vaardigheid/tier/variant/structuur, geen verkorte ontwikkelinstelling:

| Vaardigheid | Combinaties | Met onafhankelijk orakel gecontroleerde basisopgaven |
| --- | --- | --- |
| rk.v.005 | 5 × 2 × 3 = 30 | 60.000 |
| rk.v.007 | 5 × 2 × 3 = 30 | 60.000 |
| rk.v.008 | 5 × 4 × 2 = 40 | 80.000 |
| Totaal | 100 | 200.000 |

Daarbovenop 200.000 identieke reproducties en 200.000 contextwissels, waarvan
de orakelantwoorden gelijk moesten blijven. Niet tellen als 600.000 unieke
inhoudsgevallen: verschillende seeds kunnen dezelfde inhoud opleveren.
468.000 kandidaatfouten en 300.000 keuze-antwoorden zijn afzonderlijk beoordeeld.
Samenvallende fouten worden vooraf exact gefilterd; ze worden geen afleider.

Het orakel importeert geen maker, antwoordmodel of rationale productiekern en
leest alleen `publicQuestion` (Nederlandse tekst en opties). Het reconstrueert
per vaardigheid het antwoord met eigen BigInt-breukparen en kruisproducten.
Alle basisantwoorden, equivalente breuknotaties, verkeerde numerieke waarden,
ontbrekende samengestelde antwoorden, kandidaatfoutcodes en gerichte feedback
zijn gecontroleerd. Iedere meerkeuzeopgave heeft precies één juiste optie en
unieke labels. De docentvoorbeelden vallen binnen de geteste seedruimte.

Aanvullend uitgevoerd:

- Automatische, niet-geforceerde structuurselectie: 80.000 seeds verdeeld over
  alle tiers en varianten; de bedoelde structuren zijn daadwerkelijk bereikbaar.
  Hoge tiers van .007 selecteren automatisch geld/maten; gehele aantallen zijn
  daar alleen expliciete ankers.
- Seedgrenzen 0 en 4294967295, ongeldige seeds/tiers/varianten/contexten/structuren.
- .007: bekend deel als geheel consequent afgewezen; hogere niet-eenheidsbreuken
  blijven na vereenvoudiging niet-eenheidsbreuken; geld exact in centen.
- Publieke data via een gesloten veldlijst, zonder antwoordmodel, foutpatronen,
  uitleg, hints of interne inhoudssleutels; ondoorzichtige publieke ID's.
- Alleen eigen primaire vaardigheid, geen harde nieuwe voorkennisblokkades;
  rk.v.006 uitsluitend mapping en geen nieuwe registratie.
- Vergelijking met de actuele b.quantity en rk.v.003, en afzonderlijke
  inhoudelijke overlapmatrix met .001, .002 en .004. Deze controle bewijst de
  taakvorm, niet de werkelijk gebruikte mentale strategie.
- 100 deterministische docentvoorbeelden met alle hints en uitleg gegenereerd.

## Bestaande regressies

- Rekenlab model: **248/248 geslaagd**, inclusief historische versiefixtures,
  actuele 4A-makers, G1/G2/G3, hint-/eerste-antwoordgedrag en resultaatcontract.
- Rekenhuis model: **72/72 geslaagd**.
- `bouwronde1a/bouw.py --check`: **28 bron-/distributiebestanden in orde**.
- `bouw-browser.py --check`: **46 browsermodules in orde**.
- `tools/controleer.py`: **105 HTML-bestanden; alles in orde**.
- Bestaande Rekenlab-browserproef: **407 combinaties plus 60 aanvullende
  leesgevallen geslaagd**, inclusief touch/toetsenbord, opslaguitval, worker-
  afscherming, hulp, G1/G2/G3, oude sessies en herstel. Geen consolefouten,
  404 of externe verzoeken.
- Bestaande Rekenhuis `browser-phase5b.cjs`: **geslaagd** op 390, 768 en 1280 px,
  inclusief echte zichtbare sommen, hervatten, beloning, plaatsen, herladen en
  drie opslagfout-/herstelroutes met ontdubbelde bonnen. Geen consolefouten,
  404 of externe verzoeken.

De browserafhankelijkheden zijn buiten de repository geïnstalleerd onder
`/tmp/rekenlab-4b-*`. Nodeproeven gebruiken Playwright Chromium 156; de bestaande
Python-sitecontrole gebruikt haar eigen passende Chromium 151. Lokale servers
vereisten uitvoering buiten de socketsandbox; geen repository-instellingen,
serverconfiguratie of workflows zijn daarvoor aangepast.

- `tools/browsertest.py`: **88 pagina's in orde**, uitsluitend de twee bekende
  Schakelingenlab-scrollwaarschuwingen uit AGENTS.md.
- `git diff --cached --check`: geen witruimtefouten. Gegenereerde voorbeelden
  en dekkingsmatrix opnieuw gemaakt en bytegelijk bevonden.

Volledige uitvoer: [makers](testresultaten.txt) en
[bestaande regressies](regressieresultaten.txt).

## Grenzen

Geen nieuwe leerlinginterface of nieuwe vaardigheid in een echte sessie getest:
die bestaat bewust nog niet. Geen fysieke apparaten, leerlingproef, aparte
schermlezerproef, Firefox, Safari of WebKit uitgevoerd. Geen formele PO-/vmbo-
normering of ondertekende docentbeoordeling. GitHub-CI wordt voor deze draft
volgens bestaand beleid niet als uitgevoerd geclaimd. Zie overlapmatrix voor
GO .005/.007 en voorwaardelijk GO .008.
