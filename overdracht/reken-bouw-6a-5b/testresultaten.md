# Acceptatiecontrole 6A-5B — 27 oktober 2026

Aanvullende echte schermlezerproef: zie [schermlezerproef.md](schermlezerproef.md)
en [PR #258](https://github.com/jtreinders/Oefenlab/pull/258). De proef vond dat
Orca de actieve bestemming niet uitsprak; de vervolgcorrectie voegt daarvoor
een expliciete toegankelijke naam toe. De onderstaande oorspronkelijke rondes
en hun destijds vastgelegde acceptatiegrenzen blijven als historisch bewijs staan.

Basis: actuele main `b13870e`, PR #238 oorspronkelijk `8385594`, geïntegreerd in
`608c643`. #235 is na zijn merge teruggedraaid door #243. Deze ronde herstelt de
bestaande implementatie plus de vervolgcorrecties, met gerichte UI-/testcorrecties.
Geen wijzigingen in engine, generatoren, sessieformaat, economie of spelregels.

**Integratiehercontrole:** na de onderstaande groene ronde op `18ed875` is de
tussentijds gewijzigde remote head `1f27ef4` in `a64cebf` opgenomen. Zijn volledige
runtimecorrecties zijn behouden; alleen de eigen selectstijl komt daar bovenop.
De brede huis-, reken-, mobiele en taalbrowseringangen zijn op de gecombineerde
revisie herhaald: alle vier exit 0, evenals de afzonderlijke reflowproef.
De definitieve ruwe uitvoer staat in `combined-*.txt` met de bijbehorende exitbestanden.
De model-/fixture-implementaties zijn bytegelijk gebleven. De oorspronkelijke
parallelle uitslagen staan apart in `parallelle-verantwoording-1f27ef4.md`.

Daarna is de parallelle hercontrole `f97b5d6` gecombineerd met `a6f9f8a`.
Zijn extra geschiedenis-/reflow-/proefuitgangtests en WebKit-selectcorrectie zijn
behouden, evenals de aanvullende native-terug-, Ctrl-klik- en korte-viewporttests.
De laatste UI-correctie sluit open uitleg bij een Huis/Winkel-hashwissel, zodat
heropenen steeds de actuele context toont; de routeproef controleert dit via
touch en toetsenbord. De momentopname van de aanvullende sessie, inclusief de
afzonderlijke lokale WebKit-crash op main en haar geslaagde model-/5A-/5B-/5G-
en Chromium-proeven, staat in `parallelle-verantwoording-a6f9f8a.md`.
De gecombineerde revisie moet opnieuw de vereiste CI doorlopen; oude groene
uitslagen zijn geen automatische mergevrijgave voor die combinatie.

## Uitgevoerde controles

Ruwe uitvoer, inclusief de aanvankelijke fouten, staat in
[`resultaten/hercontrole-20261027/`](resultaten/hercontrole-20261027/).
Oudere logs in de bovenliggende resultatenmap zijn historisch bewijs en zijn
niet opnieuw gedateerd of overschreven.

| Controle | Resultaat |
| --- | --- |
| `python3 tools/controleer.py` | Geslaagd: 113 HTML-bestanden, 44 onderdelen, geen fouten |
| `python3 bronnen/tests/audit-controles.py` | Geslaagd: nieuwe stijluitzondering en onbekend onderwerp worden afgekeurd |
| `python3 bronnen/rekenlab/bouwronde1a/bouw.py --check` | Geslaagd: 32 bron-/distributiebestanden |
| Beide `bouw-browser.py --check` | Geslaagd: Rekenlab 50, Rekenhuis 39 modules |
| `node --test bronnen/rekenlab/tests/model.test.mjs` | Exit 0; 1 testmodule geslaagd, 0 failures/skips; 165268 ms. Deze Node-ingang rapporteert geen intern casusaantal |
| `node --test bronnen/rekenhuis/tests/model.test.mjs` | Exit 0; 1 testmodule geslaagd, 0 failures/skips; 216502 ms |
| Rekenhuis `browser.cjs` | Na de proefuitgangcorrecties volledig geslaagd: permanente bonus, schema's 1–5, import/export, gelijktijdige tabs, afsluiten vóór/na write, inrichting, huisbouw, tuin/projecten, 4B/4C/4D en geïsoleerde proefopslag; eindmelding zonder JS-/bron-/externe netwerkfouten |
| Rekenhuis `browser-phase5a.cjs` | Exit 0 in Chromium én WebKit: 18 combinaties van 0/5/10-goede reeksen op 390/768/1280, eerste/herhaalde beheersing, afbreken, ontvangst, bonus, opslagfouten, stale tabs, transporttimeout en twee gelijktijdige ontvangers |
| Rekenhuis `browser-phase5b.cjs` | Exit 0: 20 zichtbare sommen per breedte, saldo 55 → plant −4 → tweede reeks = 81; geblokkeerde/silent/readback-opslag met retry en één bon |
| Rekenhuis `browser-phase5c.cjs` | Geslaagd: 390/768/1280, hulp/spaardoel, toetsenbord plaatsen/draaien/opbergen, herladen, docentlijst en export, ook bij geblokkeerde opslag |
| Rekenhuis `browser-phase5g.cjs` | Exit 0: album, oude save, XP, claims, bonus, export/import, tabs en herladen op 390/768/1280 |
| Rekenlab `browser.cjs` | Exit 0: 407 oorspronkelijke combinaties en 60 aanvullende 1B-proeven; historische sessies, herstel, worker/privacy, hints, bediening en antwoordvormen |
| Rekenlab `browser-language.cjs` | Exit 0: 80 invoerproeven in Chromium/WebKit; aansluitend 320 verhoudingengevallen en 16 echte reeksen, munten/XP, hints, herstel en ontdubbeling |
| Rekenlab `browser-mobile.cjs` | Definitieve ingang exit 0 met Playwright 1.47 / WebKit 18 én Chromium: mobiele reeksen op 375/390/430/1280, 90 route-layouts op negen breedtes, 100 touch-/toetsenbordcombinaties, geschiedenis, acties, vijf opslagmodi, koop/ontvangst en algemene teruglinks; aansluitend 160 4B-browsergevallen en 16 echte reeksen |
| `navigation-history.cjs` | Geslaagd in Chromium en WebKit: actieve reeks, native terug annuleren bewaart invoer en snapshot; terug/vooruit behoudt snapshot en vertrekbeveiliging |
| `navigation-reflow.cjs` | Geslaagd: 60 routes (2 browsers × 6 breedtes × 5 bestemmingen), 320 px hoogte; ≥44 px knoppen, volledige select-focusrand en laatste bediening bereikbaar via hit-test |
| `toegankelijkheid.cjs` | Geslaagd: 20 schermen op 320/390/760/1280; 0 axe-overtredingen binnen navigatie/header, toetsenbord, hulp en focusherstel; toegankelijkheidsboom gecontroleerd |
| Voorganger 6A-5A-startproef | Geslaagd op 390/768/1280 plus geblokkeerde opslag. Tijdelijke kopie accepteert uitsluitend de nieuwe native vertrekwaarschuwing; oorspronkelijke behoudasserties ongewijzigd |
| `site/ontwerp/tests/homepage-b.cjs` | Exit 0: filters, toetsenbord, geschiedenis, zoom, rekenen-tegel, algemene teruglinks, touch, geblokkeerde opslag en submap |
| `python3 tools/browsertest.py` | Geslaagd: 97 pagina's. Alleen de twee bekende Schakelingenlab-waarschuwingen: practicum 625 px en lab 674 px bij 390 px schermbreedte |
| Samenloop #246 | Conflictvrije samenvoeging in aparte checkout; 58 browsermodules; 2 procent-/historische compatibiliteitsmodules geslaagd, 0 failures/skips; alle 25 touch- én 25 toetsenbordroutes en 47 doelen zichtbaar |

## Gevonden en opgelost

1. Actuele main had de navigatie via #243 verwijderd. De mergeconflicten zijn
   opgelost door de oorspronkelijke #238-versies van de teruggedraaide bestanden
   te behouden; overige main-wijzigingen, inclusief #225, blijven behouden.
2. WebKit telde native selectoverloop mee buiten het keuzeraster: onder meer
   827 px bij 768 px. Alleen het overloopgebied van de keuzelabels is begrensd,
   met 6 px ruimte voor de 3 px focusrand plus 2 px afstand. Een eerste poging
   met alleen `min-width`/gridbegrenzing bleek onvoldoende bij verse paginalaad
   en is vervangen. De definitieve proef controleert ook de volledige focusrand.
3. De 4B-/4C-regressies verwachtten onmiddellijk vertrek uit een proefomgeving.
   Zij controleren nu de bedoelde waarschuwing, annulering met exacte
   opslagvergelijking, expliciet vertrek en de oorspronkelijke behoudasserties.
4. De extra matrix controleert nu per bestemming de werkelijk gebruiksklare UI
   (worker, huisopslag of album), en na de history-commit diezelfde gereedheid,
   exacte URL/actieve bestemming en afwezigheid van browserfouten. De lokale
   WebKit-26-omgeving bleef bij herhaalde terugkeer sporadisch vastlopen met een
   onbereikbaar renderproces op 100% CPU. Dezelfde vastloper is gereproduceerd
   op een schone checkout van main `b13870e`, zonder nieuwe navigatie, na twee
   rondes Rekenen → Album → browser-terug. Een controle zonder ResizeObserver
   liep eveneens vast. Een proefaanpassing aan de observer is daarom verworpen;
   er is geen appengine- of cache-omzeiling ingevoerd. WebKit 18 / Playwright
   1.47.0, de vastgelegde CI-versie, doorloopt op dezelfde main twaalf van deze
   terugkeerrondes op 390/1280 zonder fout. De volledige definitieve mobiele
   ingang wordt met die versie gecontroleerd. De 26-vastloper blijft expliciet
   apart bewijs van een bestaande lokale browserbeperking, geen groene test.

## Samenloop en grenzen

#225 is opgenomen op main als `1ed8121`; de exacte `#vak-`-link en toegankelijke
terugtekst worden getest zonder `terug.js` te wijzigen. #246 blijft concept op
`6720593`, met alleen de gedeelde HTML-ingang als runtime-overlap. Zijn engine
en generator 2.6.0 worden niet in #238 opgenomen. De afzonderlijke samenloopproef
wijzigt geen van beide remote branches. De actuele open ontwerpen #249/#251/#254
en de documentatie-PR's #247/#250/#252/#253 zijn geen runtime-voorgangers.
#248 bevat zelfstandige makers; overige open PR's raken andere apps.

Getest met Node 24.19.0, Python 3.12.14, Playwright 1.57.0 en 1.47.0, Chromium
154.0.8037.57 en WebKit 26.0/18.0 op localhost. De axe-proef gebruikt de
Playwright-Chromiumdistributie. WebKit 18 gebruikt de Debian-12-distributie van
build 2070, met lokaal uitgepakte compatibele bibliotheken en een schrijfbare
ontwikkelcache; Debian 13 wordt door Playwright 1.47 zelf niet herkend.
WebKit-bibliotheken zijn uitsluitend lokaal onder `/workspace` uitgepakt; geen
systeem-, workflow- of hostingwijzigingen. Tijdelijke logs onder `/tmp` van vóór
de omgevingsherstart waren verdwenen en zijn niet als definitief bewijs gebruikt.

Geen fysieke iOS-/Android-, schermlezer- of leerlingproef. Het korte viewport is
een browserproef voor beschikbare ruimte, geen volledige OS-toetsenbordemulatie.
Axe beoordeelt hier de nieuwe navigatie/header en bewijst geen sitebrede WCAG-AA.
Losse niet-ingediende invoer hoeft na bevestigd vertrek niet te herstellen; de
waarschuwing benoemt dit. Annuleren bewaart die invoer. Meerdere oefentabs krijgen
geen nieuw schrijfslot; de bestaande huistransacties behouden hun vergrendeling.
De bestaande didactische open punten en aparte 42-/47-doelenacceptatie veranderen
niet door deze technische navigatieronde.

De gewone model- en browseringangen hierboven draaien vanaf de repositoryroot.
Start voor de losse reflow- en toegankelijkheidsproef een HTTP-server voor `site/`
op poort 8000. De reflowproef heeft een eigen ingang:
`node bronnen/rekenhuis/tests/navigation-reflow.cjs` (optioneel `BASE_URL` en
`REKENHUIS_BROWSER`). Voor de axe-proef staan de variabelen in `overdracht.md`.
Alle dependencies blijven ontwikkelgereedschap buiten de website.

## Vrijgave en main

De lokale technische acceptatie is afgerond voor Chromium en de vastgelegde
CI-WebKit-versie; de afzonderlijke lokale WebKit-26-beperking hierboven blijft
open en is ook op de oorspronkelijke main aangetoond. Dezelfde volledige
mobiele ingang is met de definitieve code groen uitgevoerd, zonder testuitsluitingen.

Actuele CI-uitslagen en definitieve mergestatus worden vastgelegd op
[PR #238](https://github.com/jtreinders/Oefenlab/pull/238). De vrijgavepoort blijft:
alle relevante GitHub-checks groen, actuele main verwerkt, diff/samenloop opnieuw
gecontroleerd en geen nieuwe regressies of conflicten. Een merge mag uitsluitend
via de bestaande repositoryroute; de nachtpublicatie wordt niet handmatig gestart.

## Verificatie na de merge

PR #238 is op 27 oktober 2026 om 15:33:23 UTC door account `jtreinders`
gemergd als `578621d633a1bce42a1d734554b377762f7eb3f6`, vanaf head
`1f2eb27afddbd73fe55b14fdf437c722a2009956`. Deze hervatte controlesessie
heeft de merge niet uitgevoerd. De appbestanden op main zijn bytegelijk aan die
PR-head. De uiteindelijke CI vervangt de hierboven nog historische vrijgavestatus:

| Controle op definitieve PR-head | Uitslag |
| --- | --- |
| controle | SUCCESS, run 40529661319 |
| homepage_b2 | SUCCESS, run 40529661319 |
| rekenhuis | SUCCESS, run 40529661028 |
| rekenlab | SUCCESS, run 40529661012 |
| browser / zip op PR | SKIPPED volgens bestaande workflow |
| main Controle en zip | SUCCESS, run 40532148795; controle en zip groen, browser/homepage overgeslagen volgens bestaande workflow |

Op deze main zijn lokaal opnieuw 113 HTML-bestanden/44 onderdelen en de
50/39 browsermodules gecontroleerd: geen fouten. De volledige routematrix
(100 touch-/toetsenbordcombinaties in Chromium/WebKit) en de 60 korte-viewport-
gevallen zijn opnieuw geslaagd, exit 0 (`main-navigation.txt`). De brede
gecombineerde lokale ingangen hebben eveneens exit 0: Rekenhuis, Rekenlab,
mobile (inclusief 160 4B-gevallen/16 reeksen), taal (80 invoerproeven plus
320 verhoudingengevallen/16 reeksen) en reflow.

**Open acceptatiepunt:** de schermlezerproef uit ontwerp §7 is niet aantoonbaar
uitgevoerd. Ook de PR-beschrijving noemt haar nog open. Axe en de
toegankelijkheidsboom vervangen deze proef niet. De merge is dus een feit,
maar volledige afronding van alle ontwerpacceptatie kan niet worden geclaimd.
In deze omgeving is geen Orca beschikbaar; er is geen schermlezerresultaat
verzonnen. Fysieke apparaten en leerlingacceptatie zijn eveneens niet uitgevoerd.
De afzonderlijk aangetoonde lokale WebKit-26-vastloper blijft de eerder beschreven
beperking; de vastgelegde CI-WebKit-18-ingangen zijn groen.

#246 is inmiddels vernieuwd tot `dc60ab49b1a2ee36eac83ca9e31bc6e78dc84d6a`
en blijft concept. Tegen deze main bestaat nu één tekstconflict in
`bronnen/rekenlab/tests/browser-mobile.cjs`: behoud zowel de navigatieaanroep als
de 4B-/4C-matrices. Een aparte lokale checkout heeft dit zo opgelost; geen
remote branch is gewijzigd. De 58-modulebouwcontrole is groen. Ook alle 50 Chromium-routes en alle 47
doelen zijn na deze lokale oplossing gecontroleerd: exit 0 (`main-246-routes.txt`).
De volledige nieuwe 4C-regressie is hier niet herhaald; #246 houdt zijn eigen
vrijgavepoort. Het oorspronkelijke
conflictvrije resultaat hierboven geldt uitsluitend voor de oudere head `6720593`.
Zie `main-246-merge.txt` en de lokale oplossingspatch. Er is geen handmatige
publicatie uitgevoerd of gestart.
