# Rekenhuis fase 5G-2 — permanente muntbonus

25 oktober 2026. Werkkaart: **Uitvoering en lokale controles gereed**.
PR: [#181](https://github.com/jtreinders/Oefenlab/pull/181); daar staan ook de
vereiste CI-resultaten en de uiteindelijke mergestatus.
Branch `codex/rekenhuis-5g-2-permanente-muntbonus`, gestart vanaf actuele main
`1640187`. Scope: de uitdrukkelijk gevraagde activatie van bonusmodel C uit 5F.
Gelezen: AGENTS.md, ontwikkelafspraken en overdrachten 5D, 5E, 5F en 5G-1.

## Werking

De unieke, blijvend erkende setclaims uit 5G-1 bepalen de factor:

| Sets | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Factor | ×1 | ×1,15 | ×1,30 | ×1,45 | ×1,60 | ×1,675 | ×1,75 | ×1,825 | ×1,90 | ×1,95 | ×2 |

Alleen goede eerste antwoorden op passend/hoger niveau krijgen de permanente
extra. Hints veranderen dat niet. Onder-niveau-antwoorden, afronding, foutloos,
beheersing en XP behouden hun regels. Tijdelijke extra blijft onafhankelijk:
`betaling = antwoordbasis + permanente extra + tijdelijke extra + oude bonussen`.
Bij M2 en tijdelijke ×3 geeft foutloos passend 20 + 20 + 40 + 10 = 90;
met eerste beheersing 110. Geen samengestelde ×6. Boosterprijs, verbruik en
voorraadregels zijn ongewijzigd.

De permanente extra gebruikt gehele basispunten (10000 = ×1):
`numerator = geschikte basis × (factorBps − 10000) + vorigeRest`;
`extra = floor(numerator / 10000)`, `rest = numerator % 10000`.
De geschikte basis is maximaal 30, de teller maximaal 309999: alle
JavaScript-getallen in deze berekening zijn exacte gehele getallen. Geen
floating-point-fracties of afronding per antwoord. De rest is nog geen saldo.

De snapshot wordt gemaakt vóór nieuwe XP, rechten en claims van die reeks.
Een nieuw erkende set werkt vanaf de volgende ontvangst. Per nieuwe bon zijn
regelversie, set-ID's, factor, geschikte basis, tijdelijke factor, extra en
rest vóór/na vastgelegd. Een bekende sessie geeft de oorspronkelijke bon terug,
ook na latere aankopen, gewijzigde replay of nieuwe factor.

Muziekkamer bevat nog niet beschikbare artikelen. De tiende stap en het ×2-
plafond zijn volledig modelmatig getest, maar er zijn momenteel maximaal negen
sets feitelijk te verzamelen (×1,95). Geen nieuwe artikelen toegevoegd om dit
te omzeilen.

## Bestanden en opslag

- `permanent-bonus.mjs`: formule, snapshots, bon-/restketenvalidatie en controle
  van lineaire importgeschiedenis.
- `rewards.mjs`: extra en snapshot één keer in dezelfde betaling verwerken;
  bestaande `answers` en tijdelijke `extra` behouden hun betekenis.
- `storage.mjs`: schema 6, dezelfde sleutel `rekenhuis_v1`, migratie 1–5 via
  de oorspronkelijke controles. Schema-5-XP, claims en alle oude bonnen blijven
  byte-inhoudelijk behouden; geen historische nabetaling of verzonnen rest.
- `transactions.mjs`: oorspronkelijke Web Lock, expected-controle en readback
  blijven. Import valideert beide spellen en vergelijkt ook bon-snapshots.
- `album-ui.mjs` en `app.mjs`: actieve factor, begrenzing, grondslag, toekomstige
  Muziekkamer en splitsing van toegepaste permanente/tijdelijke extra.
- Rekenlab `app.mjs`: uitsluitend de beloningstekst na ontvangst toont de
  toegepaste factor en twee extra's. Engine, planner, adaptatie, beheersing,
  generatoren en transportcontract zijn ongewijzigd.
- Browserdistributies opnieuw gegenereerd: Rekenhuis 39, Rekenlab 41 modules
  op de geteste basis met 36 vaardigheden. Een latere Rekenlab-integratie wordt
  bij de mergecontrole afzonderlijk behouden en opnieuw door CI gecontroleerd.

Schema 6 bewaart de geordende nieuwe sessie-ID's en laatste rest naast de
bonnen. De validator rekent iedere stap opnieuw uit met de opgeslagen
antwoordfeiten; ontbrekende bonnen, dubbele sessies, onbekende regels,
verkeerde factoren of resten worden geweigerd. Oude bonnen blijven buiten deze
nieuwe keten en houden hun oorspronkelijke totaal. Alle muntentellers worden
nog steeds door de volledige bonhistorie gecontroleerd.

Bij een oudere/nieuwere backup van hetzelfde profiel moet de kortere bonusketen
een exact prefix zijn van de langere. De langere keten bepaalt de laatste
rest; resten worden nooit opgeteld en ook niet met `max` gekozen. Bij
vertakking of strijdige bonnen: weigeren, oorspronkelijke opslag behouden,
exports van beide versies bewaren. Claims, XP en bezittingen volgen verder het
bestaande 5G-1-herstelcontract. Een pas geopend leeg spel kan een backup kiezen;
bonusgeschiedenis van twee bestaande verschillende profielen wordt geweigerd.

## Procesoverstijgende opslagcontrole

De nieuwe echte tabbladtest reproduceerde een oude race: de Web Lock was
wel exclusief, maar een volgend browserproces las soms nog zijn oude
localStorage-cache. Een wachttaak bleek daarvoor onvoldoende. Dit is verholpen
met `storage-fence.mjs`: een lokaal IndexedDB-record bevat uitsluitend de
SHA-256-controlesom van de laatst bevestigde JSON, geen spelgegevens, saldo,
antwoorden, inventaris of herstelkopie. Alle voortgang blijft in localStorage
én de gewone JSON-export staan.

Binnen dezelfde Web Lock leest de volgende schrijver eerst dit procesgedeelde
controlegetal. Een verouderde cache mag pas gebruikt worden als de JSON ermee
overeenkomt. De korte herhalingswacht dient alleen om cachebijwerking te
ontvangen; de timeout geeft een fout, nooit toestemming om oude gegevens te
gebruiken. Na write/readback wordt de nieuwe controlesom bevestigd vóór
lockvrijgave en succesmelding. Geen extra uitbetaling als opslag of deze
controle niet beschikbaar is. Een geslaagde write met mislukte readback blijft
onbevestigd; zodra opnieuw leesbaar wordt de werkelijke save herkenbaar en
kan dezelfde reeks veilig opnieuw worden aangeboden. Als ook de bevestiging
van het controlegetal faalt, wordt de onbevestigde wijziging teruggezet naar de
vorige JSON. Ook deze metadata-uitval en de daaropvolgende retry zijn getest.

Het controlegetal is apparaatgebonden synchronisatiemetadata en hoort niet in
een backup. Op een leeg apparaat wordt het uit de daar geldige save opgebouwd.
Tests die rechtstreeks een andere historische save injecteren wissen eerst
alleen deze testmetadata; echte imports blijven de normale vergrendelde route
volgen. Beschadigde spelopslag wordt nooit stil met een controlesom gerepareerd.

## Verificatie en afbakening

Nieuwe tests staan in `permanent-bonus.test.mjs` en
`browser-permanent-bonus.cjs`. Ze worden via de bestaande model- en
browser-entrypoints ook door de bestaande CI uitgevoerd; geen workflowwijziging.
De schema-5-fixture bevat echte pre-bonusvelden en één erkende set met actieve
booster. Historische migratietests volgen het actuele doelschema, met behoud
van alle inhoudelijke vergelijkingen. De 5G-1-tests die een oud formaat
nabouwen verwijderen expliciet de nieuwe bonusvelden uit hun testfixture.

Exacte resultaten en commando's komen in `rekenhuis-fase5g-2-tests.txt`.
De nieuwe suites omvatten alle elf bonusstanden, 1089 score/niveau/booster-
combinaties, onafhankelijke BigInt-controle, fractieoverdracht, gemengde reeksen,
nieuwe claims na ontvangst, import in beide richtingen, vertakkingen, dubbele
ontvangst, quota, onzekere readback, echte gelijktijdige tabs en bewust vertraagde
cachelezingen. Browsers controleren 390/768/1280 px en oude saves 1–5.

Niet gewijzigd: prijzen, bouwfasen, catalogus, bestaande kooprechten, tijdelijke
boosters en Rekenlab-engine. De bestaande 5 MB-importgrens en browserquota blijven gelden. Geen handmatige
publicatie, hosting-, workflow-,
secret- of gedeelde sitewijziging. Geen fysieke apparaten, Safari/WebKit,
schermlezer- of leerlingproef uitgevoerd. Lokale JSON is niet fraudebestendig.

Samenloop: #175/#178 (losse Rekenlab-4A-bronnen) en #177 (Weerlabproeven)
zijn inmiddels opgenomen in main; laatste gecontroleerde main `5cf6a96`.
#162 (homepage), #180 (SEO) en #183 (Weerlab-stijlgids) zijn geen noodzakelijke
voorganger. De parallelle #182 integreert 40 Rekenlab-vaardigheden en raakt ook
`app.mjs` en de browserdistributie. Geen functionele afhankelijkheid, maar vóór
merge worden actuele main, behoud van de bonusweergave, distributies en de
gezamenlijke CI gecontroleerd. Deze fase wijzigt de engine niet.
