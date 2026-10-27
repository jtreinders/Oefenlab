# Implementatie gedeelde spelnavigatie 6A-5B

Opdracht: issue #232, goedgekeurd ontwerp `ontwerp.md`. Begonnen vanaf main
`07f6809`, op eigen branch. Eerste concept-PR #235 is op 26 oktober 2026 om
18:54:42 UTC door een andere actie gemergd als `7a2d0af`; deze agent heeft die
merge niet uitgevoerd. De volledige lokale controles waren toen nog niet klaar.
Vervolgcorrecties en testbewijs staan op `codex/reken-bouw-6a-5b-hercontrole`,
concept-PR #238. Geen handmatige publicatie.

Op 27 oktober is opnieuw uitgegaan van main `b13870e`. PR #243 had de te vroeg
gemergde navigatie teruggedraaid om de publicatie vrij te maken. Die terugdraaiing
verwees expliciet naar #238 voor de gecorrigeerde herintroductie. Daarom bevat
#238 nu de volledige gecorrigeerde navigatie, niet alleen een reparatie op de
oude implementatie. Main is samengevoegd als `b85b9a2`; uitsluitend de afgesproken
UI-bestanden zijn opnieuw ingebracht. De overige actuele wijzigingen op main,
waaronder #225, #239 en #245, blijven behouden.

## Bestanden en gedrag

- `site/rekenen/navigatie.js` en `.css`: één gewone navigatie met Start, Rekenen,
  Huis, Winkel en Album. Desktop bovenaan; onder 760 CSS-pixels vast onderaan,
  met gemeten balkhoogte en ruimte voor de safe area. Eén actieve bestemming,
  zichtbare focus, skiplink en contextuele hulp met focusherstel.
- De vier HTML-ingangen laden deze spelspecifieke bestanden. Start behoudt
  introductievoorkeur en `#uitleg`; algemene site-uitgangen blijven bij `terug.js`.
- Rekenlab `app.mjs`: uitsluitend UI-status voor lopende acties, ontvangst en
  bevestigde opslag. Na een write wordt exact dezelfde JSON teruggelezen; vóór
  vertrek wordt de actuele opslag opnieuw vergeleken. Geen nieuwe conceptopslag.
  Bij actieve reeks of vluchtige invoer staat **Blijven en verder rekenen** voorop.
  Mislukte opslag meldt mogelijk voortgangsverlies. Navigatie start of stopt geen
  sessie en dient geen antwoord in. Native herladen/terug/sluiten gebruikt aanvullend
  `beforeunload`; de browser bepaalt tekst en beschikbaarheid.
- Rekenhuis `app.mjs`, HTML en CSS: `#winkel` toont de bestaande catalogus als
  hoofdweergave, met bestaande filters en dezelfde koophandler/transactie/save.
  Binnen-/tuincontext blijft zichtbaar; wisselen is expliciet. Plaatsen gaat via
  de eigen inventaris. Een hashwissel verandert geen saldo, huiskeuze of camera.
  Vertrek wacht op een lopende transactie; vluchtige plannen en geheugenwijzigingen
  zonder opslag krijgen een waarschuwing en exportadvies.
- Album houdt zijn bestaande initialisatie-/migratietransactie. Alleen de
  navigatieadapter wordt na initialisatie vrijgegeven.
- Browsermodules zijn uitsluitend opnieuw gemaakt met de bestaande bouwscripts.
  Nieuwe browserproeven staan onder `bronnen/rekenhuis/tests/navigation-*.cjs` en
  `browser-navigation.cjs`; de bestaande mobiele Rekenlab-ingang roept ze aan.
  De oude huisproef sluit de zelfstandige winkel voordat hij kamerbediening gebruikt.

## Behoud en samenloop

Geen wijzigingen in rekenengine, worker, recovery, generators, skills, hints,
corrector, adaptatie, beheersing of sessiecontract. De 42 vaardigheden en generator
2.5.0 blijven behouden; historische fixtures en versies zijn niet vernieuwd.
Geen wijzigingen in economie, munten, XP, bonussen, catalogus, inventaris-, huis-,
import/export-, migratie-, lock- of opslagregels. Sleutels en schema 6 blijven gelijk.
De navigatie heeft geen saldo- of XP-cache en kent zelf geen beloning toe.

De actuele parallelle Rekenlab-PR's #246 (47 vaardigheden) en #248 (zelfstandige
procentgeneratoren) staan op 27 oktober nog als concept open. Ze zijn niet
overgenomen of gewijzigd. De navigatie gebruikt geen vaste vaardigheidslijst en
de vertrekbeveiliging hangt niet af van het antwoordtype. #249, #251 en #254
ontwerpen de latere winkel-, huis- en albumfases; hun restyling valt buiten #238.
Vóór een merge moeten main en deze samenloop opnieuw gecontroleerd worden.

Open PR's en alle 145 remote branches zijn geïnventariseerd. De bestaande
Rekenlab-/Claude-branches zijn niet gewijzigd. PR #233 en later #236 raken andere
apps; hun integratie op main is behouden. #225 is tijdens uitvoering vernieuwd
van `f962e76` naar `1c08882` en daarna gemergd als `1ed8121`. Die actuele main is
zonder conflicten opgenomen. Zijn algemene teruglinks en testaanpassingen blijven
bij die PR; deze implementatie dupliceert of herschrijft `terug.js` niet.
Een afzonderlijke browserproef heeft de exacte #225-versie vóór integratie getest.

## Testen en vrijgave

Zie `testresultaten.md` voor de definitieve uitslagen en eventuele blokkades.
De volledige controle was bij de externe merge van #235 nog niet voltooid.
De oorspronkelijke CI vond een verouderde tekstverwachting bij Rekenlab en een
oude huisbedieningsroute in de Rekenhuis-test. De vervolg-PR herstelt die grenzen;
geen behoudasserties of historische fixtures zijn verwijderd.

De screenshotmatrix in `beelden/` bevat synthetische browserbeelden op
320/390/760/1280 px. `toegankelijkheid.cjs` reproduceert de afzonderlijke axe- en
toetsenbordproef: start een lokale server en voer het script vanaf repositoryroot
uit met `BASE_URL`, `AXE_PATH` naar een tijdelijke installatie van axe-core en
Playwright in `NODE_PATH`. Dit voegt geen website-afhankelijkheid toe.

Automatische axe-, toetsenbord- en toegankelijkheidsboomproeven vervangen geen
volledige toets met een fysieke schermlezer, fysieke iOS-telefoon of leerlingen.
Losse invoer wordt na bevestigd vertrek niet volledig hersteld; dat is de
uitdrukkelijk goedgekeurde grens van deze fase. Meerdere gelijktijdige oefentabs
krijgen geen nieuw schrijfslot. Gewone huis-/winkeltransacties behouden wel hun
bestaande vergrendeling en controle tegen verouderde tabbladen.
