# PR #261 — leerlingbediening, hercontrole 28 oktober 2026

Basis: actuele main e4c6416. De bestaande PR-branch is zonder force-push met
main samengevoegd. De productiediff beperkt zich tot app.mjs, browser/app.js en
style.css. Geen generator-, sessie-, bewijs-, voortgangs- of beloningswijziging.

Voor het eerste antwoord is Controleer primair. Na goed is Volgende primair.
Na fout is Controleer verbeterd antwoord primair; na goed verbeteren Volgende.
Een nieuwe opgave herstelt tekst, zichtbaarheid en stijl. Opnieuw maakt de
controleknop weer bruikbaar zonder het eerste antwoord te veranderen.
Korte sommen krijgen een groter accentvlak; contexttekst blijft begrensd.

## Gerichte controles

- 30 scenario's met echte productie-.js en worker: Chromium én WebKit op
  375/390/430/768/1280 px. Goed eerste antwoord, fout, hint, goede verbetering,
  Opnieuw, Volgende en hervatten. Zowel contexten als restvelden.
- 80 bestaande invoerproeven slagen in beide browsers op 375/390/430/1280.
  De fout-na-correct-proef gebruikt nu expliciet Opnieuw; een verborgen
  controleknop wordt niet kunstmatig bediend.
- De nieuwe matrix draait mee via de bestaande mobiele browseringang.
- Zie beelden/README.md en resultaten/ voor werkelijk uitgevoerde proeven.
  De brede model- en browsersuites worden afzonderlijk afgerond; hun actuele
  eindstatus wordt voor merge aangevuld. Geen onvoltooide run als GO tellen.

## Historie, CI en publicatie

De oude head e677872b had groene Controle/Rekenhuis-checks, maar Rekenlab faalde
in de WebKit-teruglink van de gedeelde navigatietest (run 40584029105,
job 122470638484, navigation-return-link.cjs:12). De eigen mobiele routes waren
ervoor geslaagd. Dat is geen groene volledige CI en wordt niet herlabeld.

Een eerste lokale brede mobiele poging miste de standaard-Chromium voor de
Rekenhuis-navigatiehelper. De volledige run wordt met de bestaande expliciete
REKENHUIS_BROWSER-optie herhaald; de eerste foutlog blijft bewaard. Geen test
of workflow overgeslagen of gewijzigd. WebKit gebruikt lokale uitgepakte
bibliotheken in /tmp, geen systeempakketinstallatie. De lokale browserversie
is Playwright 1.62.1; CI gebruikt de bestaande workflowversie.

De open PR's #246/#261 raken Rekenlab. #276 bevat uitsluitend 4E-bronnen;
#277 betreft een Rekenhuis-boomkandidaat. #278/#274/#275/#273 betreffen
scheikunde, #262 Weerlab. #272 stelt een publicatiewijziging voor en is niet
samengevoegd. Deze ronde verandert geen van die andere branches of workflows.

Read-only livecontrole van browser/versions.js op jtreinders.nl meldt 2.5.0.
Een merge bewijst geen livepublicatie. De bestaande nachtworkflow op main is
nog gepland; #272 is een open voorstel om die tijdelijk uit te zetten.
Geen handmatige publicatie of wijziging van hosting, secrets of facturering.

## Definitieve lokale eindcontrole

Alle aangevraagde relevante lokale proeven zijn daadwerkelijk afgerond:
255/255 Rekenlab-modeltests, 82/82 Rekenhuis-modeltests, de brede bestaande
Chromium-suite (407 + 60 gevallen), de volledige mobiele ingang in beide
engines (MIME-blokkadereproductie, tien antwoorden, hervatten, tabs, foutopslag,
30 nieuwe antwoordtoestandscenario's, volledige gedeelde navigatie en 160
4B-browsergevallen plus 16 echte reeksen), en 80 antwoordvormproeven gevolgd
door 320 bestaande 4A-browsergevallen en 16 reeksen. Alle logs staan hieronder
in resultaten/. Geen consolefouten, externe verzoeken of overloop gerapporteerd.

De eerder falende WebKit-teruglink is op de combinatie met actuele main nu
binnen de volledige navigatieproef geslaagd; die helper is niet aangepast.
De eerste foutpoging is bewaard en niet als succes geteld. Alle oude
reken-/sessie-/beheersings- en Rekenhuis-productbestanden zijn bytegelijk aan
main; uitsluitend de presentatie/knopbediening verandert. Het modelorakel
controleert exacte oude en huidige sommen, niet dezelfde UI-implementatie.

Visueel geïnspecteerd: korte som op 375, context op 1280 en restvelden in
WebKit op 390; de automatische matrix controleert alle vijf breedtes. Er zijn
40 screenshots, waaronder tien onbeantwoorde korte sommen. Geen fysieke
telefoon- of echte schermlezerproef geclaimd in deze bedieningsronde.

Technisch lokaal GO. GitHub op codecommit 1745fc8: Controle en zip en Rekenlab
succesvol (runs 40645083158/40645083198). De PR-workflow doet op actuele main
alleen modellen en bronbouw; browsers zijn daarom hierboven echt lokaal
uitgevoerd. De aanvullende bewijscommit verandert alleen overdracht/beelden/
logs. Ook op die definitieve PR-head moeten de vereiste checks groen zijn
voordat er gemergd wordt. Geen handmatige workflow- of publicatiestart.
