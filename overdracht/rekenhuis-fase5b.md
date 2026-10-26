# Rekenhuis fase 5B — integratie- en leerlingroute

Vervolg: [fase 5C — leerlingklaar maken en begeleide docenttest](rekenhuis-fase5c.md).

23 oktober 2026 · Werkkaart: **Ter controle** · Branch `test/rekenhuis-fase5b`.
Startbasis: GitHub-main `8e91fd45433e9e32c47e2b414f722e470ff5df6a`.
Bij oplevering overgenomen: actuele main `6a8e19e` (PR #85).
De expliciete opdracht autoriseert gerichte verbeteringen binnen deze route.
Geen merge of publicatie uitgevoerd.

## Oordeel en vrijgaveadvies

De technische leerlingroute werkt in de uitgevoerde Chromium-browserproeven op
390, 768 en 1280 pixels, inclusief touch-emulatie. Saldo, beloningsbewijs,
inventaris, plaatsing en rekenvoortgang blijven behouden. De geteste fouten geven
geen succesmelding voor een beloning zonder bevestigde opslag.

**Advies: geschikt voor een begeleide proef na beoordeling van deze PR.** Voor
brede zelfstandige inzet in groep 5–8 eerst een korte proef met echte leerlingen
en fysieke telefoon/tablet uitvoeren. Deze technische browserproef bewijst geen
begrijpelijkheid bij kinderen en geen werking op fysieke iPad/iPhone/Android.
Geen leerlingen betrokken; geen fysieke apparaatproeven uitgevoerd. WebKit,
Safari en Firefox zijn in deze ronde niet opnieuw uitgevoerd. De oudere
5A-resultaten daarvoor zijn geen nieuwe 5B-testresultaten.

## Voorbereiding en gecontroleerde wijzigingen

Gelezen: `AGENTS.md`, `ONTWIKKELAFSPRAKEN.md`, Rekenhuis-overdrachten fase 1–4,
4D en 5A; Rekenlab-LEESMIJ, startblokkade en taal/antwoordvormen inclusief de
restinvoer-aanvulling. De betrokken UI, ontvanger, transport, transactiecode en
bestaande model-/browsertests zijn bekeken. PR #83 is via GitHub en de lokale
merge `b54f786` gecontroleerd: same-origin ontvangst, validatie, Web Lock,
gezamenlijke opslag van saldo/bon en bevestigende terugleescontrole.

GitHub bevestigde de startbasis via de connector. `git fetch` werkte aanvankelijk
niet binnen de beperkte sandbox; met toegestane netwerktoegang werkte Git wel.
Bij de eindcontrole was #85 inmiddels gemergd. Die ontwerpwijzigingen zijn met
een conflictvrije rebase overgenomen; de twee apps zijn daarin ongewijzigd.
De algemene sitebrowsercontrole is op deze eindbasis opnieuw geslaagd.
Na #83 bevat #82 (`057cc8a`, merge `7bb67ef`) de gedeeltelijke restinvoer en
Enter-bediening. Die blijven behouden. #84 bevat ontwerpvoorbeelden buiten de
leerlingroute en is niet gewijzigd. Geen oude implementatie uit #83 teruggezet.

## Testmethode

Werkelijke Chromium, HTTP en de productie-browsermodules met echte rekenworker.
De nieuwe `browser-phase5b.cjs` leest uitsluitend de zichtbare tafelsom of
verhaalsom, rekent de twee zichtbare factoren uit en vult het antwoord in via de
leerlinginterface. Geen interne generator-/antwoordimport, resultaatfixture,
simulator of kunstmatig saldo in deze volledige routes. Opslag wordt voor
controle alleen uitgelezen. De test doorloopt per breedte twee reeksen van tien
opgaven en daarnaast drie echte reeksen voor opslagfouten.

De bestaande 5A-proef is aanvullend opnieuw uitgevoerd. De gewone routes daarin
geven ook werkelijk antwoorden via de UI, maar halen de antwoorden uit het
interne generatormodel. Alleen de afzonderlijke transport-/originproeven
gebruiken expliciete contractfixtures. Die zijn technische foutinjecties en
worden niet als gemaakte leerlingopgaven of leerlingonderzoek gepresenteerd.

Foutinjectie in de nieuwe proef verandert uitsluitend het gedrag van de
opslag-API; geen opgegeven of beloond resultaat wordt gefabriceerd.

## Resultaten per scenario

| Scenario | Waarneming | Uitslag |
| --- | --- | --- |
| Start Rekenlab | Vaardigheden laden; tien opgaven starten via UI | Geslaagd, 3 breedtes |
| Tien opgaven maken | Alle eerste antwoorden via zichtbare som berekend en door echte worker gecontroleerd | Geslaagd, 3 × 10 |
| Resultaatpagina | 10 van 10 eerste antwoorden; beloning 30, beheersingsbonus 0 | Geslaagd |
| Automatische beloning | Eén bon, 30 verdiend, saldo 25 + 30 = 55 | Geslaagd |
| Naar Rekenhuis | Resultaatlink opent huis; zichtbaar saldo 55 | Geslaagd |
| Kopen | Plant gekocht via touch; prijs 4; saldo 51; één eigen inventarisobject | Geslaagd |
| Plaatsen | Eigen kamer, inventarisselectie en tik op vloertegel 3,3; opgeslagen positie x=2,y=2 | Geslaagd |
| Beide apps herladen | Resultaat/voortgang byte-inhoudelijk gelijk; huis, saldo, inventaris en plaatsing blijven gelijk | Geslaagd |
| Tweede reeks | Nieuwe sessie en bon; nog 30 verdiend; totaal verdiend 60, saldo 81 | Geslaagd, 3 × 10 |
| Onvoltooide reeks hervatten | Herladen vóór antwoord vier herstelt dezelfde opgave en reeds geregistreerde antwoorden; daarna normaal afgerond | Geslaagd, 3 breedtes |
| Resultaat herladen / dezelfde reeks opnieuw | Geen tweede betaling; bestaande bon bevestigd | Geslaagd, nieuwe en 5A-proef |
| Meerdere tabbladen | Oude huis-tab kan nieuw saldo niet overschrijven; twee resultaat-tabs leveren geen dubbele bon | Geslaagd, 5A-proef |
| Twee ontvangers tegelijk | Exclusieve transactie geeft precies één betaling | Geslaagd, 5A-proef |
| Quota / schrijffout | Geen bevestigde munten; retry na herstel geeft één betaling | Geslaagd, 5A-proef |
| Geblokkeerd lezen huisopslag | Geen succesmelding; na herstel/retry één bon en 30 verdiend | Geslaagd, nieuwe proef |
| Schrijven stil genegeerd | Teruglezen wijkt af, dus geen succesmelding; na herstel één betaling | Geslaagd, nieuwe proef |
| Write gelukt, teruglezen faalt | Geen succesmelding ondanks mogelijke write; retry vindt bestaande bon, saldo blijft 55 | Geslaagd, nieuwe proef |
| Ontbrekende Web Locks | Geen bevestigde beloning | Geslaagd, 5A-proef |
| Beschadigde huisopslag | Blijft intact; geen beloningssucces | Geslaagd, 5A-proef |
| Ontvanger antwoordt niet | Timeout geeft geen betalingsbewijs; latere overdracht werkt | Geslaagd, 5A-proef |
| Verkeerde origin / source | Bericht genegeerd; geen betaling | Geslaagd, 5A-proef |
| Reeks afbreken | Geen munten en geen nieuwe huisopslag | Geslaagd, 5A-proef |
| 0/5/10 juiste antwoorden | Zonder booster respectievelijk 5/15/30 verdiend | Geslaagd, 5A-proef op 3 breedtes |
| Eerste beheersing | Zes echte reeksen leveren eenmaal de bestaande bonus op | Geslaagd, 5A-proef |
| Netwerk en console | Geen onverwachte JS-fouten, 404 of externe verzoeken in gerichte routes | Geslaagd |

De foutproeven controleren de zichtbare beloningstekst én de bewaarde staat.
Een geslaagde write met verloren leesbevestiging wordt bewust als onbevestigd
getoond. Geen algemene garantie voor ieder denkbaar browserdefect: dit zijn de
expliciet uitgevoerde scenario's.

## Leerlingvriendelijkheid en gerichte oplossingen

| Vraag voor groep 5–8 | Bevinding / oplossing |
| --- | --- |
| Hoe verdien ik munten? | Vooraf stond alleen onderaan een korte verwijzing. Nu direct bij Start: maak alle tien af, daarna resultaat en huis. |
| Hoeveel krijg ik? | In Rekenlab ontbrak vooraf uitleg. Nu een inklapbaar blok met bestaande regels en voorbeelden 5/15/30; eerste antwoorden, boosters, eerste beheersing en geen beloning voor afbreken/vrij proberen benoemd. |
| Waar vind ik mijn huis? | De bestaande resultaatlink is duidelijk gelabeld en in alle routes gebruikt; behouden. |
| Hoe koop en plaats ik? | Bestaande koopmelding verwijst naar inventaris; eigen kamer, selectie en vrije tegel werken via touch. Geen aanpassing nodig. |
| Wat als iets niet werkt? | De foutmelding verwees slechts naar JSON. Nu concrete volgorde: opnieuw proberen, resultaten bewaren vóór een nieuwe reeks, docent helpen bij inlezen via Bewaren & meenemen. |
| Klopt de uitleg in Rekenhuis? | Twee achtergebleven teksten uit vóór #83 gecorrigeerd: automatische koppeling bestaat; alleen afgeronde reeksen worden beloond. |

De schermen start 390, resultaat 390, geplaatst 768 en opslagfout 390 zijn
visueel bekeken. Knoppen en tekst zijn leesbaar, routeknoppen overlappen niet.
De route heeft geen horizontale pagina-overloop. Begrippen zoals beheersing,
booster en inventaris blijven aandachtspunten voor de echte leerlingproef.
Geen wijziging aan generatoren, didactische beslissingen, prijzen, startmunten,
beloningsregels, save-schema, illustraties of gedeelde sitebestanden.

## Screenshots

Echte browseropnamen; geen gegenereerde beelden. Elke reeks start met een leeg
browserprofiel. De screenshots tonen het gewone spel, geen voorbeeldtuinsave.

| Stap | 390 px | 768 px | 1280 px |
| --- | --- | --- | --- |
| Start | [beeld](rekenhuis-fase5b-beelden/start-390.png) | [beeld](rekenhuis-fase5b-beelden/start-768.png) | [beeld](rekenhuis-fase5b-beelden/start-1280.png) |
| Opgave | [beeld](rekenhuis-fase5b-beelden/opgave-390.png) | [beeld](rekenhuis-fase5b-beelden/opgave-768.png) | [beeld](rekenhuis-fase5b-beelden/opgave-1280.png) |
| Resultaat en beloning | [beeld](rekenhuis-fase5b-beelden/leerling-resultaat-390.png) | [beeld](rekenhuis-fase5b-beelden/leerling-resultaat-768.png) | [beeld](rekenhuis-fase5b-beelden/leerling-resultaat-1280.png) |
| Gekocht | [beeld](rekenhuis-fase5b-beelden/gekocht-390.png) | [beeld](rekenhuis-fase5b-beelden/gekocht-768.png) | [beeld](rekenhuis-fase5b-beelden/gekocht-1280.png) |
| Geplaatst | [beeld](rekenhuis-fase5b-beelden/geplaatst-390.png) | [beeld](rekenhuis-fase5b-beelden/geplaatst-768.png) | [beeld](rekenhuis-fase5b-beelden/geplaatst-1280.png) |
| Tweede reeks | [beeld](rekenhuis-fase5b-beelden/tweede-reeks-390.png) | [beeld](rekenhuis-fase5b-beelden/tweede-reeks-768.png) | [beeld](rekenhuis-fase5b-beelden/tweede-reeks-1280.png) |

Opslagfouten: [geblokkeerd](rekenhuis-fase5b-beelden/fout-blocked.png),
[write genegeerd](rekenhuis-fase5b-beelden/fout-silent.png),
[teruglezen mislukt](rekenhuis-fase5b-beelden/fout-readback.png),
[quota](rekenhuis-fase5b-beelden/opslagfout-quota.png).

## Overblijvende risico's

- Fysieke apparaat-, schermlezer- en leerlingproef ontbreken. Touch-emulatie op
  alle drie breedtes is uitgevoerd op een Linux-host, geen fysieke touchhardware.
- Alleen lokale browseropslag: wissen, ander apparaat/browser/origin en oude
  backups op een leeg profiel kunnen beloningshistorie verliezen. Geen accounts
  of servergarantie; dit is geen fraudebestendige administratie.
- HTTPS/localhost en Web Locks nodig voor bevestigde beloningen. Oude open
  websiteversies na een eventuele latere uitrol sluiten/herladen.
- Een mislukte beloning opnieuw aanbieden voordat een nieuwe reeks start.
  Rekenlab bewaart geen archief van alle oude reeksen; de JSON-bewaarstap blijft
  daarom relevant. Bij volledig geblokkeerde rekenopslag is hervatten na sluiten
  niet mogelijk; de interface meldt dat oefenen alleen in het open venster kan.
- De bestaande muntbalans en spaardoelen zijn technisch gecontroleerd, niet op
  motivatie of passendheid in de klas beoordeeld.

## Overige controles

- Rekenhuis-model: **60/60** groepen geslaagd.
- Rekenlab-model: **123/123** groepen geslaagd.
- Bestaande Rekenhuis-browserproef fase 1–4D: geslaagd, inclusief tuin,
  toetsenbord, muis/touch, pinch, migratie en echte import/export.
- Gerichte Rekenlab-browserproef (`QUICK=1`): geslaagd, inclusief 60 aanvullende
  1b-gevallen, G1/G2/G3, opslag en herstel. De volledige oude
  407-combinatiematrix is in deze ronde niet opnieuw uitgevoerd.
- `tools/controleer.py`: **82 HTML-bestanden**, 36 onderdelen, alles in orde.
- Bron/browserdistributies: **26 Rekenlab- en 32 Rekenhuis-modules** in orde.
- Algemene sitebrowsercontrole op eindbasis #85: **66 pagina's in orde**, geen
  JS-/netwerkfouten. Alleen de twee bekende overloopwaarschuwingen van
  Schakelingenlab (567/615 px). De eerste run op #84 had daarnaast twee
  ontwerpwaarschuwingen (407 px); die verdwijnen met de overgenomen #85.
  Rekenlab en Rekenhuis hebben in beide runs geen waarschuwing.
- `git diff --check`: geslaagd.
- Browser: Chromium **154.0.8037.57**, Playwright **1.62.1**, Linux.

## Nog uit te voeren praktijkproef

Laat enkele leerlingen uit groep 5–8 zonder mondelinge uitleg een reeks maken,
de beloning uitleggen, het huis vinden, een plant kopen/plaatsen en terugkeren
voor een tweede reeks. Observeer waar zij hulp vragen; een geslaagde technische
klikroute geldt niet als bewijs van begrip. Controleer op een fysieke telefoon
en tablet ook het schermtoetsenbord, tikken op tegels, scrollen en herladen.
Gebruik een apart browserprofiel voor een opslagfout en laat de leerling de
herstelmelding volgen. Verwijder daarvoor geen bestaande leerlingvoortgang.

## Herhalen en bestanden

`browser-phase5b.cjs` start zelf een lokale server, leest zichtbare sommen,
test drie breedtes met touch en drie opslagfouten; optioneel `REKENHUIS_BASE`
voor een bestaande server en `REKENHUIS_SCREENSHOT_DIR` voor opnamen.
De bestaande Rekenhuis-workflow voert deze proef voortaan ook uit.

```sh
python3 tools/controleer.py
python3 bronnen/rekenlab/bouw-browser.py --check
python3 bronnen/rekenhuis/bouw-browser.py --check
node bronnen/rekenhuis/tests/model.test.mjs
node bronnen/rekenlab/tests/model.test.mjs
REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser-phase5b.cjs
REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser-phase5a.cjs
REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser.cjs
REKENLAB_BROWSER=/usr/bin/chromium REKENLAB_QUICK=1 node bronnen/rekenlab/tests/browser.cjs
python3 tools/browsertest.py
```

De browserpadvariabelen zijn lokaal optioneel; CI gebruikt Playwrights browser.
De algemene siteproef gebruikt hier een tijdelijke launcher die uitsluitend
`/usr/bin/chromium` kiest, omdat de standaard Playwright-download ontbreekt.
`tools/` blijft ongewijzigd. Ruwe uitvoer en eindresultaten staan in
[rekenhuis-fase5b-tests.txt](rekenhuis-fase5b-tests.txt).
