# Winkel 6A-5C — implementatie ter visuele beoordeling

27 oktober 2026. Branch `codex/reken-bouw-6a-5c-winkel`, vanaf actuele main
`bd5c2987e43ac874d4b6d0f485b2e17cb1a7b03f`. De gebruikersopdracht geeft
implementatievrijgave voor het ontwerp van #249. **Concept; niet mergen.**
Geen handmatige publicatie.
[Concept-PR #263](https://github.com/jtreinders/Oefenlab/pull/263).

De zelfstandige winkel heeft lichte zandvlakken, warme houttinten en lokale
amberkleurige koopknoppen. De kaarten tonen het bestaande spelbeeld, naam,
prijs, onafhankelijk bezit en betaalbaarheid. Desktop heeft categorieknoppen
naast het assortiment; mobiel gelabelde keuzelijsten en twee kaarten vanaf
360 px, één op 320 px. De muntenteller blijft op ruime mobiele hoogtes onder
de bestaande spelheader staan; op korte/reflow-schermen scrollt hij mee.

De kop is na visuele controle ingekort: in de eerste mobiele viewport komen
ook productbeelden in beeld. Dubbele winkel-/inventarisknoppen uit de oude
bouwbalk zijn in de winkel verborgen. De primaire knop **Naar mijn inventaris**
blijft over en opent de eigen inventaris, ook vanuit een geleende voorbeeldkamer.
Na afloop krijgt de inventariskop focus. Huis- en bouwmogelijkheden blijven
expliciet bereikbaar, evenals boosters, album, bewaren en export.

De bestaande `thumbnail` en het standaardbeeldprofiel blijven leidend: dezelfde
beelden als het gekochte object, zonder vervorming of nieuwe beeldmapping.
**Geen nieuwe illustraties, geen algemene activering van de 4D-proefbeelden.**
De rijkere materiaaluitstraling van de referentie is hiermee nog niet voor ieder
artikel bereikt. De interface is vernieuwd; de kwaliteit van de bestaande
productillustraties blijft een afzonderlijk traject.

## Behoud en bestanden

- `index.html`: winkelkop, context, inventaris-/huisovergang, categorieruimte,
  assortimenttelling en verwijzing naar de bestaande bouwmogelijkheden.
- `style.css`: uitsluitend lokale winkelcomponenten; gedeelde kleurvariabelen,
  navigatie en vormgeving van de huisvloer blijven intact.
- `app.mjs`: winkelpresentatie, bezit/tekort, categorieknoppen, open/sluitbaar
  detailblok en focusherstel. Het detail staat in de leesvolgorde na de gekozen
  kaart; de koopactie blijft op die kaart. Geen tweede kooproute.
- `browser/app.js`: alleen via de bestaande browserbouw gegenereerd.
- Vier bestaande Rekenhuis-browsertests volgen de nieuwe zichtbare
  inventarisovergang, categorieknoppen en prijsklasse. Alle controles op saldo,
  unieke instanties, plaatsing, import en herstel blijven bestaan.
- `browser-shop.cjs` en `browser-shop-review.cjs`: nieuwe winkel-, grens-,
  toegankelijkheids- en visuele regressies. Alleen ontwikkelgereedschap.

De gehele bestaande koopcallback met `transact(s => buy(s, item.id))` blijft
ongewijzigd. Geen wijziging aan catalogus, prijzen, muntregels, boosters,
inventarisgegevens, aankoopregels, schema, opslag, migraties of bonusregels.
De baseline uit het ontwerp wordt volledig vergeleken, inclusief de 36 artikelen,
144 standaardaanzichten, twee boosters, bouwprijzen, kavels en zes projecten.
De behoudsgrens staat tevens bytegelijk vast in `resultaten/behoud.json`.

De bestaande feedbackregio meldt na aankoop ook het saldo. Focus blijft op de
koopkaart; als Koop door het nieuwe saldo uitgeschakeld raakt, krijgt het
productbeeld op dezelfde kaart focus. De busy-melding staat buiten het tijdelijk
inerte hoofddeel, zodat zij voor hulpsoftware beschikbaar blijft. Dit voegt geen
nieuwe transactieblokkering toe. Bij onbevestigd opslaan verschijnt hersteladvies
voor aankopen, zonder de belofte dat opnieuw kopen wordt ontdubbeld. Bij
geblokkeerde opslag benoemt de melding uitdrukkelijk ‘Alleen in dit venster’.
De bestaande werking in het geheugen wordt behouden; export blijft bereikbaar.

## #258 en parallel werk

#258 is open, geen concept en conflictvrij tegen main bd5c298. De diff is opnieuw
gelezen: één gerichte aanpassing van de toegankelijke navigatienaam, twee
aansluitende testwijzigingen en controleerbare Orca-documentatie. Er zijn geen
open reviewthreads of reviews met gevraagde wijzigingen. De echte Orca-proef
op de runtimewijziging heeft exit 0; de latere PR-commits voegen bewijs toe.

CI op definitieve head `cc2706475db23aa60e030920e3e0966925836e22`:

| Workflow/job | Resultaat |
| --- | --- |
| Controle en zip, run 40550871954, algemene controle | success |
| Dezelfde run, homepage_b2 | success |
| Rekenhuis, run 40550871622 | success |
| Rekenlab, run 40550871545, poging 2 | **failure** |

De Rekenlab-job slaagt voor model, bronbouw en basisbrowser. De mobiele matrix
slaagt voor Chromium en WebKit; in de daaropvolgende gedeelde navigatieproef
meldt WebKit om 18:20:37 UTC **‘WebKit encountered an internal error’** bij
`navigation-return-link.cjs:12`, tijdens terugkeer naar de algemene homepage.
De laatste antwoordvormstap wordt daardoor overgeslagen. De log is bewaard.
Dit is de actuele blokkade, geen facturatiefout en geen groen resultaat.
**De actuele derde poging loopt inmiddels op dezelfde head (job 122383461568).**
Geen dubbele run gestart en geen test-/workflowversoepeling toegepast. Zolang
die niet groen is, blijft de mergevoorwaarde onvervuld. **#258 is nog niet
gemergd. Er is geen mergecommit of CI-na-merge te melden.**
De bestaande main-run Controle en zip (40539232772) op bd5c298 is groen.
De winkel is geen omweg om #258 vrij te geven; zij blijft zelfstandig concept.

Open PR's opnieuw geïnventariseerd: #246 verandert Rekenlab en onder meer
`browser-mobile.cjs`, waar #258 ook één navigatie-assertie toevoegt. Bij een
latere integratie moeten zowel de navigatiecontrole als de 4B/4C-matrices blijven.
Een lokale `git merge-tree --write-tree` op de actuele PR-heads bevestigt precies
één tekstconflict in `browser-mobile.cjs`; dit is als bewijs vastgelegd, zonder
werkboom of andere branch te wijzigen. #246 blijft concept met eigen
CI-blokkade en is geen noodzakelijke voorganger.
#248 bevat alleen zelfstandige 4D-generatoren onder `bronnen/rekenlab/bouwronde4d`.
#247 raakt homepage/niveaus, niet deze winkel. #257 en #237 zijn andere onderwerpen.
Laatste hercontrole: ook #259 (centrale leeromgeving, alleen overdracht), #260
(afgeronde 5A-status), #261 (Rekenlab-knoppen/opgavepresentatie, concept; alleen
Rekenlab app/browser/style) en #262 (Weerlab-overdracht) veranderen geen
winkeldiffbestand. Geen daarvan is een noodzakelijke voorganger van #258
of deze winkel. #261 behoudt zijn eigen controle-/vrijgavepoort.
Geen parallelle branch gewijzigd of overgenomen; geen Rekenlab-engine,
generator of adaptieve didactiek gewijzigd. De nieuwe winkeldiff overlapt geen
bestand van #258 of deze parallelle ontwikkelingen.

## Beoordeling en resterende acceptatie

Zie [testresultaten](testresultaten.md) en [beeldindex](beelden/README.md).
De screenshots gebruiken lokale synthetische spelprofielen.

De opdrachtgever beoordeelt de concrete amber-/houtuitwerking, kaartgrootte,
compacte kop en mobiele indeling. Dit is nog geen visueel akkoord. Er zijn geen
nieuwe functionele/prijsbesluiten nodig. Uniforme rijkere artikelillustraties en
vrijgave van 4D-proefbeelden zijn bewust geen onderdeel van deze implementatie.
Een fysieke telefoon/tablet, nieuwe echte schermlezerproef van de winkel en
leerlingacceptatie zijn niet uitgevoerd. Axe, toegankelijke productboom,
contrastberekening en toetsenbordproeven vervangen die niet.

## Oplevering

#263 staat open als concept en is volgens GitHub conflictvrij tegen main
bd5c298. De twee bijbehorende Actions-runs (40562087405 en 40562087533) zijn
conform het repositorybeleid **skipped wegens conceptstatus**; dat zijn geen
nieuwe groene CI-tests. De lokale eindproeven en ruwe uitvoer staan in dit
pakket. #258 blijft open zolang de actuele herhaalde Rekenlab-job nog loopt.
