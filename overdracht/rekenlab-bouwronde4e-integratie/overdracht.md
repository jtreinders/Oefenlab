# Rekenlab 4E — definitieve integratie van acht meetvaardigheden

## Uitkomst en vrijgavepoort

**GO voor lokale inhoudelijke en technische acceptatie.** De kandidaat bevat precies **60 actieve vaardigheden / generator 2.8.0**. PR [#288](https://github.com/jtreinders/Oefenlab/pull/288) bevat de definitieve externe CI-resultaten, geteste head en eventuele mergecommit. Merge uitsluitend na werkelijke groene vereiste CI op die head, actuele diff-/maincontrole en zonder conflicten. Skipped draft-runs tellen niet als groen.

Uitgangsbasis was main `26061e9668289e74169fe9ad02aa10509e0fa5a2`: 52 / 2.7.0. De noodzakelijke bronmerge #276 (`19ce85ec`) en afzonderlijke Rekenhuis-testreparatie #284 (`a439e1ce`) waren al met werkelijke groene CI afgerond. De huidige ronde bouwt geen nieuwe vaardigheid en wijzigt geen productiecode ten opzichte van het bestaande codecheckpoint `5ddcd44`; dit is gecontroleerd met bytevergelijking en [app-fingerprint](vrijgave-resultaten/app-fingerprint.json).

## Veiligstelling en behouden scope

De oorspronkelijke werkboom `/workspace/Oefenlab-4e-integratie` was intact. Eerst zijn git status, een volledige binaire patch en een archief van aanvullingen/bewijzen buiten de werkboom bewaard. De documentatiecommit `cff92df` is zonder reset of force-push bijgehaald. Afgeronde eindlogs bleken ook na de verbindingsuitval aanwezig: de meetmatrix, taal/4A en decimalen waren werkelijk groen. Alle bewijsbestanden zijn vervolgens op dezelfde bestaande PR-branch veiliggesteld. Zie [veiligstelling](veiligstelling.json).

De dertien door de proeven vernieuwde historische afbeeldingen zijn eerst bytegelijk gekopieerd naar `beelden-regressie/`; daarna zijn hun oorspronkelijke git-bytes hersteld. Ook aanvullende regressiebeelden zijn bewaard; het [manifest](regressiebeelden-manifest.json) legt de hashes vast. Oude fixtures, vraagmodellen, generatoren en sessies zijn niet herschreven. Eerdere fout- en afgebroken logs staan afzonderlijk in `diagnose-herstel/` en blijven ook op hun oorspronkelijke auditpad beschikbaar. Zij tellen niet als vrijgavebewijs.

Uitsluitend rk.m.003, .004, .005, .006, .007, .021 en rk.v.024/.025 worden geregistreerd. rk.m.001/.002/.010 en rk.v.008 blijven inactief. Geen wijziging in Rekenhuis-economie, andere labs, gedeelde navigatie/stijl, hosting, secrets of workflows. De nachtpublicatie blijft uitgeschakeld zoals in #272. **Geen handmatige publicatie.** Open #277 en #287 zijn geïnventariseerd en niet gewijzigd.

## Definitief uitgevoerde controles

| Controle | Werkelijk resultaat | Bewijs |
|---|---|---|
| Volledige gezamenlijke modelingang, opnieuw uitgevoerd | 398/398, 0 skipped; G1/G2/G3, eerste bewijs, recovery, contract 1.0 en beloningen | `vrijgave-resultaten/modellen.txt` |
| Nieuwe onafhankelijke runtime-matrix in die ingang | 168750 zichtbare vragen: 270 tier/variant/structuurcellen × 625; alle opties, foutpatronen, notaties, eenheden, uitsluitend eigen primaire credit | dezelfde log en `bouwronde4e-integratie/runtime.test.mjs` |
| Elf bronmakers, opnieuw uitgevoerd | 11/11; 234375 gevallen, twee herstelde kandidaten blijven inactief | `vrijgave-resultaten/bronmatrix.txt` |
| Oudere volledige fixtures, opnieuw uitgevoerd | 1507500 exacte modellen en 179 hervatte sessies | `vrijgave-resultaten/historie-oud.txt` |
| Bevroren 2.7.0 in gezamenlijke modelingang | 307500 exacte modellen / 52 hervatte sessies | `vrijgave-resultaten/modellen.txt` |
| Nieuwe meetbrowsermatrix, complete bewaarde ingang | 900 gevallen / 16 volledige reeksen, beide engines en 375/390/430/768/1280; echte Rekenhuis-ontvangst en duplicaatcontrole | `resultaten/browser-meten-vast.txt` en exit 0 |
| Historische browsermatrix | 120 gevallen / 24 volledige oude reeksen; negen versies, beide engines, vijf breedtes | `resultaten/browser-historie.txt` |
| Nieuwe toetsenbord-/opslagmatrix | 48/48, alle acht IDs, beide engines, normaal/geblokkeerd/beschadigd | `resultaten/browser-opslag-toetsenbord.txt` |
| Eenheden, notaties, breuken en primaire knop, opnieuw uitgevoerd | 32 scenario's plus vier exacte tijdsbreuken; eerste bewijs ongewijzigd; 100 screenshots | `vrijgave-resultaten/beelden-en-knoppen.txt` |
| Bestaande algemene Rekenlab-ingang | 407 plus 60 aanvullende gevallen | `resultaten/rekenlab-browser.txt` |
| Complete taal/antwoordvorm + verplichte 4A-kindmatrix | 80 plus 320 gevallen en 16 volledige reeksen; complete ingang exit 0 | `resultaten/rekenlab-browser-language.txt` |
| Decimalen | 704 gevallen / 16 volledige reeksen; complete ingang exit 0 | `resultaten/rekenlab-browser-decimals.txt` |
| Volledige samengestelde mobiele ingang, opnieuw uitgevoerd | exit 0, **585,563948201 s**, binnen bestaande 600 s; antwoordtoestanden, gedeelde navigatie en volledige 4B/4C/4D-kinderen | `vrijgave-resultaten/mobiel.txt` en `mobiel.tijd.json` |
| Bestaande bronnen 4A–4D | 397/397 | `resultaten/bronnen-4a-4d.txt` |
| Zes Rekenhuis-browseringangen | hoofdproef, 5A/5B/5C, permanente bonus en 5G alle exit 0 | `resultaten/rekenhuis-*.txt` / `.exit` |
| Bronbouw / browserbouw / repository / controleregels, opnieuw uitgevoerd | 57 bestanden / 75 modules / geen fouten / audit groen | `vrijgave-resultaten/bronbouw.txt`, `browserbouw.txt`, `repository.txt`, `audit.txt` |

De samengestelde mobiele tijd is monotonic gemeten vanaf processtart tot de echte exit, inclusief alle kinderen en afsluiting. Er draaide geen andere zware testsuite tijdens deze meting. Geen noodzakelijke controle is vervangen door een vaste wachttijd; geen assertion, tier, browser of dekking is verwijderd. Er was geen verdere infrastructuuroptimalisatie nodig. Complete bewaarde proeven zijn na herstel gecontroleerd op eindstatus en toepassingsbytes; losse groene regels zijn niet als groen totaal opgevoerd.

## Didactiek, historie en Rekenhuis

De bestaande engine, planner, exacte corrector, hints, verbetering en resultaatontvanger blijven leidend. De acht canonieke makers worden via één private adapter gebouwd; de ontwerpfaçade met elf IDs wordt niet geïmporteerd. Zie het [vaardighedencontract](vaardighedencontract.md) voor vijf tiers, verplichte denkhandelingen, primaire bewijs-ID, invoer, hulp en hervatten. De [actieve matrix](registry.json) bevat alle zestig IDs en de gesloten historische 2.7.0-grens.

G2 behoudt tier≥3, venster 20, minstens twaalf eerste antwoorden, 85% correct, 70% zelfstandig en minstens twee varianten. Daarbovenop worden echte primaire structuren en eenheidsrelaties geëist. De planner verzamelt die op de werkelijke tier; T5 van de vijf conversiemakers consolideert eerdere relaties met honderdsten. Zes of negen structuurcombinaties en minstens zes echte inhoudscasussen zijn vereist. Twintig starts per vaardigheid bereikten alle dekking binnen dertig gewone antwoorden; geen vraag-/tierforcing. Context, seed, optiepositie en variant geven geen nieuw inhoudsbewijs. Alleen de eigen primaire ID ontvangt credit.

G3 behoudt de bestaande wachttijd en vraagt nieuw zelfstandig bewijs. Verbetering wijzigt het eerste antwoord niet. De acht beloningsproeven controleren contract 1.0, eenmalige eigen beheersingsbonus, permanente en tijdelijke bonus, export/import en herwinnen zonder tweede betaling. De browserproeven controleren daarnaast werkelijke ontvangst en ontdubbeling bij herladen.

De 2.7.0-baseline is vóór integratie bevroren op de oorspronkelijke broncommit; 1.0.0–2.7.0 blijven ondersteund. Alle historische fixtures en bestaande Rekenhuis-bestanden zijn bytegelijk aan de uitgangsbasis. De totale volledige historische vergelijking omvat **1815000 modellen / 231 hervatte sessies**. De huidige versie is pas als kandidaat gekozen na de onafhankelijke reken- en historische modelpoort; activering volgt uitsluitend na de volledige vrijgavepoort.

## Visuele acceptatie en omgeving

[100 definitieve screenshots en het overzicht van daadwerkelijk bekeken beelden](beelden-definitief/README.md): alle acht vaardigheden, vaste velden en andere vormen in beide engines op 390/1280, vier exacte tijdsbreuken en 32 feedback-/knoptoestanden. Bij hervatting zijn zestien hoofdbeelden en acht aanvullende toestandsbeelden rechtstreeks bekeken. Alle acht tonen leesbare vragen, vaste eenheden, ruime velden en zichtbare focus. Lange contexten vereisen verticaal scrollen. Correcte feedback maakt Volgende primair; een eenheidsfout houdt Controleer verbeterd antwoord primair. De browseringangen controleren daarnaast alle vijf breedtes, geen horizontale overloop en toetsenbord/focus.

De bestaande enkelkoloms rekeninterface blijft in de gedeelde `ol-`-vormgeving. Geen nieuwe tweekoloms labinterface of engine. De overgenomen kleine taalvorm 'noten kost' is niet rekenkundig dubbelzinnig; volledige taalredactie van historische bronnen is geen vrijgaveclaim.

[Werkelijke omgeving en lokale browserpaden](omgeving.txt): Node 24.19.0, Playwright 1.62.1, Chromium 154 via `/usr/bin/chromium`, echte WebKit 26.5 v2336 onder `/workspace/.oefenlab-browsers`. WebKit-bibliotheken lokaal uitgepakt; geen gesimuleerd browserresultaat. Geen fysieke iPhone, echte Safari-app of schermlezer getest. [Reproduceerbare commando's](reproduceren.md) en [machineleesbare acceptatie](vrijgave-resultaten/acceptatie.json).

## Laatste stap

Alle lokale criteria zijn groen. Controleer definitieve head, actuele main en PR-diff opnieuw; zet #288 gereed en wacht echte groene vereiste CI af. Leg CI-runlinks, geteste SHA, mergecommit en de verificatie van 60 / 2.8.0 op main vast in de PR-overdracht. Geen nieuwe bouwronde, workflowherstel of publicatie. De eerdere tijdelijke omgevingsblokkade is opgelost; het [oude blokkerapport](status-na-omgevingsuitval.md) blijft uitsluitend als historie bewaard.
