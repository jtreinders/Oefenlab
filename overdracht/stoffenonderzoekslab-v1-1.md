# Stoffenonderzoekslab v1.1 — uitvoering

Status: **Ter controle**. Scope goedgekeurd in de Codex-opdracht voor versie 1.1 op 19 oktober 2026. Basis: actuele `main` commit `9a8ac6657ba92052997606ef1802caa6121d72e9` (inclusief de recente NaSk Startlab-wijzigingen). Branch: `feature/stoffenonderzoekslab-v1-1`. Niet samenvoegen of publiceren zonder afzonderlijke toestemming.

## Uitvoeringsplan en resultaat per bestand

| Bestand onder `bronnen/stoffenonderzoekslab/` | Wijziging | Belangrijkste regressierisico |
|---|---|---|
| `app.mjs` | Onderzoekscyclus, koppeling van invoer aan `s.research`, lokale opslag, meetblad, opdrachten, feedback, experimentkaarten en beeldbank. | Oude voortgang, fout-/hintscore, terugkeer uit andere tabs, bediening en contextwijzigingen. |
| `research.mjs` (nieuw) | Onderzoeksgegevens, gevalideerde opslagmomentopname, meetregels en criteria voor drie opdrachten. Gebruikt de bestaande rekenkern. | Onverenigbare meetregels, oude conclusies en voortijdig onthulde berekeningen. |
| `research-ui.mjs` (nieuw) | Kaarten, vijf herkenbare stappen en tabelpresentatie. | Toegankelijke labels en compacte mobiele keuze. |
| `style.css` | Lokale responsieve kaarten, stapmarkering en meettabel met focusbare regio. | Overloop en leesbaarheid. |
| `index.html` | Bestaande centrale beeldbank-CSS laden. | Relatieve paden. |
| `view2d.mjs` | In Vrij proberen de berekende balkinhoud pas na een correct antwoord tonen. Afmetingen blijven zichtbaar. | Uitleg en oefenen moeten hun bestaande illustratie houden. |
| `build.py` | De twee nieuwe modules als `.mjs` én `.js` genereren. | De hosting mag geen `.mjs` nodig hebben om te starten. |
| `tests/browser.cjs` | Uitleg op antwoordinhoud controleren; wachten op laden na herladen; alcoholvoorspelling kiezen. | Bestaande correcte routes blijven doorlopen. |
| `tests/research.mjs`, `tests/research-browser.cjs` (nieuw) | Nieuwe status-, migratie-, meetblad- en leerlingroutes testen. | Ongemerkte dataverwisseling of verloren leerlinginvoer. |

De overeenkomstige bestanden in `site/natuurkunde/stoffenonderzoekslab/` zijn met de bestaande generator gemaakt. De natuurkundige rekenkern, de 3D-renderer, de 18 doelen, bestaande oefenbank en gedeelde componenten zijn inhoudelijk ongewijzigd. Er is geen grafiek toegevoegd: die is optioneel en de meettabel biedt de vereiste basisvergelijking.

## Leerlingroute

Vrij proberen toont **Voorspel → Onderzoek → Meet en observeer → Concludeer → Verklaar**. De huidige stap is tekstueel en met `aria-current` gemarkeerd. Getallen worden alleen gevraagd bij de bestaande kwantitatieve proeven; kwalitatieve proeven gebruiken beschrijvingen. Na een gecontroleerde conclusie vergelijkt het blad de opgeslagen voorspelling, conclusie en waarneming. Een onjuiste voorspelling verhindert een juiste conclusie niet.

De leerling kiest een passende verklaringszin en schrijft een eigen verklaring. De gekozen verklaring wordt inhoudelijk gecontroleerd; de vrije tekst wordt bewaard, maar wordt niet automatisch semantisch beoordeeld. De interface zegt dit ook. Alleen een vinkje bij een oefenvraag telt nog steeds voor zelfstandig geoefende leerdoelen.

Drie opdrachten gebruiken uitsluitend bestaande simulaties:

- **Begeleid, klas 1:** massa en volume van aluminium bij drie volumes; dichtheden zelf berekenen.
- **Zelfstandig, klas 2:** twee zelfgekozen verschillende materialen bij twee gelijke volumes vergelijken.
- **Uitdaging:** hetzelfde onregelmatige voorwerp bij drie verschillende beginstanden meten.

Alle drie zijn via de browserinterface tot de afrondmelding doorlopen.

## Opslag en proefgrenzen

De sleutel `stoffenonderzoekslab_v1` blijft bestaan. Het record krijgt `schemaVersion: 2` en een gevalideerde `researchSession` met eigen versie 2. Bestaande `progress`, module en tab blijven behouden. Alleen de actieve onderzoeksmomentopname wordt bewaard; dit is geen tweede draaiende simulatie. Terugkeren uit Uitleg/Oefenen herstelt die momentopname.

Instellingen aanpassen behoudt verwachtingstekst, waarnemingstekst en eerder vastgelegde meetregels. Elke meetregel bewaart zijn proefopzet en revisie. Een oude gecontroleerde conclusie vervalt; het blad meldt de gewijzigde situatie en toont de eerdere voorspelling. Een nieuwe meting krijgt pas een berekend resultaat nadat het eigen antwoord voor die instelling is gecontroleerd. Bij balkvolume blijven ingestelde afmetingen onderscheiden van een aparte volumemeting.

Een ander experiment, een andere opdracht of **Nieuw onderzoek** begint bewust een leeg onderzoeksblad. Het leerdoeloverzicht wordt niet gewist. De animatieknop **Opnieuw** herhaalt dezelfde proef en behoudt de voorspelling en notities. Maximaal 30 meetregels en begrensde teksten per onderzoeksblad; geen account, verzending of externe opslag.

## Beeldbank en bediening

Alleen bestaande goedgekeurde beelden via `toonAfbeelding`: `veiligheidsbril`, `bekerglas-vergelijking` en `maatcilinder-vergelijking`. De bestaande catalogus en de beelden zijn niet veranderd. Bijschriften blijven behouden; deze beelden dienen alleen voor herkenning. De exacte schaal- en modeltekeningen blijven beschikbaar voor meten. Een falende catalogus blokkeert de activiteit niet.

Kaarten hebben een korte beschrijving, geselecteerde toestand en Basis/PLUS. Een native compacte keuzelijst blijft beschikbaar. De kaarten zijn op mobiel inklapbaar. OrbitControls, draaiknop, zoomknoppen en bestaande native materiaalkeuzes blijven behouden. Geen belangrijke handeling is afhankelijk van slepen. De vijf modules, drie tabs, animatieknoppen en WebGL-fallback blijven bestaan.

## Testresultaten en beperkingen

Zie `stoffenonderzoekslab-tests.md` voor resultaten en opdrachten. Nieuwe screenshots staan in `stoffenonderzoekslab-beelden/v1-1/`. De dekkingsmatrix is niet gewijzigd: dezelfde 18 leerdoelen blijven gedekt; v1.1 verbetert de didactische uitvoering.

Niet fysiek getest: telefoon, tablet, Chromebook, digibord of schermlezer. Touch is met Playwright geëmuleerd. Geen volledige WCAG-certificering. Getest met geïnstalleerde Chrome, lokale server en software-WebGL. De volledige Python-sitebrowsertest is niet uitgevoerd omdat de lokale Python-runtime geen Playwright bevat; de gerichte Node/Playwright-tests en volledige statische sitecontrole zijn wel uitgevoerd. De GitHub-workflow voert daarnaast de bestaande controles op Linux uit.

Vervolg kan een leerlingproef in de klas zijn. Een massa-volumegrafiek en verdere 3D-optimalisatie zijn mogelijke latere uitbreidingen en zijn geen onderdeel van deze versie. Referentielabs, centrale catalogus en gedeelde componenten zijn niet gewijzigd.
