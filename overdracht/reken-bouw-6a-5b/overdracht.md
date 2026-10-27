# Implementatie gedeelde spelnavigatie 6A-5B

Opdracht: issue #232, goedgekeurd ontwerp `ontwerp.md`. Begonnen vanaf main
`07f6809`, op eigen branch. Eerste concept-PR #235 is op 26 oktober 2026 om
18:54:42 UTC door een andere actie gemergd als `7a2d0af`; deze agent heeft die
merge niet uitgevoerd. De volledige lokale controles waren toen nog niet klaar.
Vervolgcorrecties en testbewijs staan op `codex/reken-bouw-6a-5b-hercontrole`,
PR #238 (inmiddels gemergd). Geen handmatige publicatie.

## Hercontrole 27 oktober 2026

Tijdens de laatste pushcontrole bleek de remote branch aanvullend bijgewerkt
tot `1f27ef4`, met voorgangers `043f374` en `b85b9a2`. Die wijzigingen zijn in
`a64cebf` samengevoegd zonder force-push. Alle aanvullende runtimecode daarvan
is behouden: navigatie bij modulelaadfouten, expliciete initialisatiestatus,
bescherming van de laatste nog zichtbare invoer en mobiele ruimte voor de
sticky header. De eigen runtimeaanvulling daarop is uitsluitend de gerichte
WebKit-selectstijl. Beide testsets zijn gecombineerd; de oorspronkelijke
parallelle verantwoording is als afzonderlijk historisch document bewaard.
De gecombineerde huis-, reken-, mobiele en taalbrowseringangen zijn herhaald:
alle vier exit 0. De ruwe `combined-*`-logs zijn toegevoegd.

De vervolgopdracht vraagt afronding en uitsluitend een merge na volledige groene
controle. Actuele main bij hervatten: `b13870e`. PR #243 had #235 inmiddels
teruggedraaid wegens rode browsercontroles. Daarom is main in #238 verwerkt met
behoud van de oorspronkelijke navigatie plus de bestaande vervolgcorrecties van
#238 (integratiecommit `608c643`). Dit herstelt de teruggedraaide implementatie;
er is geen tweede navigatie-, sessie-, opslag- of koopimplementatie gemaakt.

De aanvullende tests controleren nu alle 25 bestemmingcombinaties zowel via
touch als toetsenbord, het exacte `#vak-`-contract en de toegankelijke terugtekst
van #225, en native browser-terug/vooruit tijdens een echte actieve reeks.
Annuleren bewaart invoer en snapshot; bevestigd terug/vooruit behoudt de snapshot
en activeert de vertrekbeveiliging opnieuw. Zie het actuele
[testverslag](testresultaten.md) voor uitslagen en vrijgave.

De uitgebreide geschiedenisproef trof ook een lokale WebKit-26-vastloper.
Dezelfde vastloper is aangetoond op een schone main-checkout zonder spelnavigatie;
een observerhypothese is met een controleproef verworpen. De productcode is
hiervoor niet omzeild of uitgebreid. De definitieve mobiele controle gebruikt
daarnaast Playwright 1.47 / WebKit 18, zoals de bestaande CI. De aanvankelijke
fouten, baselinevergelijking en definitieve uitslag blijven afzonderlijk in het
testverslag staan; de 26-vastloper wordt niet als geslaagde proef meegeteld.

De aanvullende reflowproef vond in WebKit een echte overloop van de native
vaardigheidskeuze in de gridindeling (onder meer 768 px: scrollbreedte 827 px).
`style.css` van Rekenlab begrenst uitsluitend de overloop van de drie native
keuzelabels binnen hun gridkolom, met 6 px extra ruimte voor de focusrand en een
compenserende marge zodat de bestaande indeling behouden blijft. De opties,
labels en selectbediening blijven beschikbaar. De nieuwe `navigation-reflow.cjs` controleert alle vijf
routes bij zes breedtes en 320 px hoogte, met werkelijke focus en hit-testing van
de laatste bediening boven de vaste balken. De volledige mobiele ingang wordt
na de correctie opnieuw uitgevoerd, inclusief WebKit en de navigatiematrix.

De brede huisproef vond daarnaast twee oude proefuitgangen die onmiddellijk
vertrek verwachtten. Ze moeten nu de bedoelde proefwaarschuwing afhandelen.
De 4B- en 4C-proeven controleren eerst de standaardfocus en annulering met
exact savebehoud, bevestigen daarna expliciet **Toch verlaten**, en houden hun
oorspronkelijke opslag-, beeld- en terugkeerasserties. De productbeveiliging is
hiervoor niet versoepeld. De volledige huisingang wordt opnieuw uitgevoerd.

PR #225 is gemergd als `1ed8121`; `site/terug.js` blijft exact zoals op main.
PR #246 staat op `6720593` als concept. Een aparte testcheckout combineert die
47-doelenintegratie met deze navigatie zonder tekstconflict; de 2.5.0-historie,
procentregressies en navigatie worden daar afzonderlijk gecontroleerd. De engine
van #246 wordt niet opgenomen in #238. PR #249 bevat alleen het ontwerp voor
6A-5C en kan na deze technische navigatiebasis worden opgevolgd. #248 bevat
zelfstandige makers buiten de runtime; #247 is documentatie. Geen van die
branches is gewijzigd of gemergd door deze ronde.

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

## Definitieve maincontrole

PR #238 is extern gemergd op 27 oktober 2026, 15:33:23 UTC, als
`578621d633a1bce42a1d734554b377762f7eb3f6`. Alle vier relevante PR-checks
zijn groen; ook main Controle en zip is groen. Lokale maincontrole: statisch,
browserbouw, 100 routecombinaties en 60 korte-viewportgevallen geslaagd.
Zie het slot van `testresultaten.md` voor exacte runs, revisies en bewijs.

De schermlezerproef uit het ontwerp is nog niet aantoonbaar uitgevoerd; volledige
ontwerpacceptatie blijft daarom open ondanks de reeds uitgevoerde merge.
De actuele concept-PR #246 heeft één conflict in de mobiele testingang;
beide testaanroepen moeten bij integratie behouden blijven. De eerdere
conflictvrije samenloop gold voor zijn oudere head. Geen handmatige publicatie.
