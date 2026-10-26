# Rekenlab ↔ Rekenhuis — fase 5A

Datum: 23 oktober 2026. Status: **Ter controle**. Branch: `feature/rekenlab-rekenhuis-fase5a`, begonnen vanaf main `bc861e8` (inclusief PR #79), vóór oplevering bijgewerkt naar actuele main `ae9273e` (inclusief PR #81). Geen merge of publicatie uitgevoerd. Deze expliciete fase-5A-opdracht is het scope-akkoord; release vraagt afzonderlijke beoordeling.

## Vooronderzoek en beschikbaar contract

Gelezen: AGENTS.md, ONTWIKKELAFSPRAKEN.md, Rekenhuis-overdrachten fase 1–4/4D, Rekenlab-prototype/startblokkade/feedback/bouwrondes, LEESMIJ, G2/G3-registratie en de betrokken runtime-, herstel-, opslag- en testcode. De lokale checkout is via `git fetch` en fast-forward bijgewerkt naar actuele main; ook de ontwikkelafspraken op GitHub zijn gecontroleerd. Tijdens de oplevering werd PR #81 met taal/antwoordvormen opgenomen in main. Die wijzigingen zijn zonder conflicten overgenomen; de twee restvelden, nieuwe tekstlaag en actuele corrector zijn behouden. De bijbehorende overdracht is gelezen en modellen, beide 5A-browserroutes en Rekenlab-route-/feedback-/antwoordvormproeven zijn daarna opnieuw uitgevoerd.

`Practice.summary()` levert resultaatcontract **1.0** al volledig genoeg voor deze koppeling. Geen tweede sessiemodel of corrector toegevoegd.

| Bestaand gegeven | Gebruik |
| --- | --- |
| `sessionId`, definitieve `eventId` | Stabiele identiteit; één beloningsbewijs per sessie |
| `status`, `completedTen`, `allTenCorrect`, `results[]` | Alleen exact tien afgeronde eerste antwoorden belonen |
| Per antwoord: `eventId`, `questionId`, `skillId`, `correct`, `tier`, `variant`, `difficultyRelation`, `helped` | Valideren, rekenen met bestaande beloningsregels en antwoord-ID's ontdubbelen |
| `generatorId`, `generatorVersion`, `seed`, `features`, `at`, `adaptation` | Bestaande metadata blijven in de oorspronkelijke export; geen nieuwe beoordeling ervan door het spel |
| `firstMasteredSkills[]`, `events[]` | Bestaande historische eerste beheersingsfeiten; deduplicatie op vaardigheid én gebeurtenis |

`helped` is het beschikbare blijvende bewijs voor inhoudelijke hints/telhulp. Het contract bevat geen volledige hinttekst of afzonderlijke teller van alle hintklikken; die worden niet verzonnen. Een hint vóór het eerste antwoord blijft geregistreerd. Hints en verbeteringen ná het eerste antwoord veranderen de score, beheersing en beloning niet. De huidige planner geeft passende opgaven en lagere ondersteuning uit. `above` bestaat in het contract, maar heeft nog geen gewone leerlingroute; de tests gebruiken hiervoor expliciete contract-/pending-fixtures. Er is geen nieuwe uitdaging of generator toegevoegd.

## Volledige leerlingroute

1. Open Rekenlab, kies een module/vaardigheid en start tien opgaven. De bestaande worker controleert de antwoorden en past de oefenroute aan. Hints en verbeteren blijven werken.
2. Klik na de tiende opgave op Volgende. De resultaatpagina toont het aantal juiste **eerste** antwoorden, de bestaande vaardigheidsinformatie en details per opgave.
3. Rekenlab draagt dezelfde summary lokaal over aan de Rekenhuis-ontvanger. Tijdens het wachten staat er nog geen toegekend muntbedrag.
4. Rekenhuis valideert de summary, leest de actuele save, past zijn eigen regels toe en bewaart saldo en beloningsbewijs samen. Pas na bevestigde opslag verschijnt bijvoorbeeld: **“Beloning verwerkt en opgeslagen in je Rekenhuis: 30 munten verdiend. Beheersingsbonus: 0 munten.”** Een herhaalde ontvangst meldt dat de reeks al verwerkt was.
5. **Naar mijn Rekenhuis** opent het bestaande huis met het nieuwe saldo. De leerling kan daar kopen, bouwen en inrichten. Een reeds geopend oud huis-tabblad moet eerst herladen; het mag het nieuwe saldo niet overschrijven.
6. Via **Terug naar rekenen** verschijnt de bestaande resultaatpagina opnieuw, zonder dubbele betaling. **Nog een reeks oefenen** opent de bestaande keuzes. Een volgende reeks krijgt een nieuwe sessie-ID.

Een afgebroken reeks verdient niets, ook niet voor reeds goede antwoorden of een eventueel beheersingsfeit tijdens die onafgemaakte reeks. Vrij proberen blijft buiten de registratie en beloning.

Bij een fout staat **“Beloning niet bevestigd”**, zonder toegekende munten. **Probeer overdracht opnieuw** biedt dezelfde sessie opnieuw aan. Een geslaagde write met verloren bevestiging wordt bij retry als bestaande bon teruggevonden. JSON-export blijft beschikbaar voor later handmatig aanbieden via Resultaat importeren in het bestaande docenttestlab van Rekenhuis. Bewaar bij aanhoudende fouten deze JSON vóór het starten van een nieuwe reeks: Rekenlab heeft geen nieuw archief van alle oude sessies gekregen. De bestaande vaardigheidsvoortgang blijft wel bewaard.

## Overdracht, opslag en beveiligingsgrenzen

Gekozen methode: een tijdelijk verborgen **same-origin iframe** met `postMessage`. Rekenlab verstuurt uitsluitend de summary, zonder muntbedragen, saldo of save. `ontvangst.html` en `ontvangst.mjs` horen bij Rekenhuis en gebruiken diens validator, beloningsregels en opslag. Er staan geen resultaten in URL, hash, cookies of een serverrequest. Het frame verdwijnt na bevestiging/fout/timeout. Er is geen backend, account, externe dienst of nieuwe runtimebibliotheek.

De beide kanten controleren exact `origin` en het verwachte `event.source`. De antwoordpoort controleert bovendien de willekeurige aanvraag-ID en sessie-ID. Er wordt nooit met `'*'` verzonden. Een vreemde origin, ander venster of niet-passend antwoord wordt genegeerd. Een timeout is geen betalingsbewijs.

`localStorage` biedt zelf geen atomaire lees-wijzig-schrijfoperatie tussen tabbladen. Daarom gebruiken **alle Rekenhuis-schrijvers** dezelfde exclusieve **Web Lock**: beloningen, aankopen, inrichting, eerste aanleg/migratie en save-import. Binnen die lock worden de actuele gegevens opnieuw gelezen, gevalideerd en als één JSON-record geschreven. Een bevestigende read controleert de write. Saldo en ontvangstbewijs staan in hetzelfde record, zodat er geen apart “betaald maar bon ontbreekt”-venster ontstaat. Bestaande huis-tabbladen vergelijken ook hun oorspronkelijke opslagtekst; zelfs vóór een vertraagd storage-event kan een oude staat het nieuwe record niet overschrijven. Tijdens de korte opslaghandeling is de bediening tijdelijk bezet (`aria-busy`/`inert`).

Voor veilige blijvende opslag zijn HTTPS (of localhost) en een browser met Web Locks nodig. Zonder deze ondersteuning wordt **geen beloning** bevestigd. Rekenlab blijft oefenen; het bestaande huis blijft bij onbruikbare opslag tijdelijk in het geheugen in te richten en te exporteren. Beschadigde Rekenhuis-opslag wordt niet stil vervangen of met een nieuw spel beloond. Een bewuste geldige save-import kan die herstellen. De 4D-beoordelingswereld houdt haar afzonderlijke sleutel en lock; echte leerlingbeloningen gaan alleen naar het normale spel.

**Dit is geen beveiligde toets of fraudebestendige muntadministratie.** Origin is protocol + host + poort, geen directorygrens. Alle scripts op dezelfde origin kunnen technisch bij dezelfde lokale opslag. De browsergebruiker kan ontwikkelgereedschap, JSON en lokale data aanpassen. Een lokale handtekening met een in JavaScript ingebouwd geheim zou dit niet oplossen. De validator beschermt tegen ongeldige/tegenstrijdige invoer en ongelukkige herhaling; hij bewijst niet dat een ongemanipuleerde leerling de antwoorden gaf. De bestaande docentensimulator en resultaatimport blijven expliciete test-/herstelmogelijkheden.

Wissen van alle browserdata, een andere browser/origin/apparaat of herstel van uitsluitend een oude backup op een leeg apparaat verwijdert ook de lokale kennis van eerdere betalingen. Zonder serveridentiteit is daar geen globale garantie tegen replay mogelijk. Oude reeds geopende websiteversies kennen de nieuwe lock niet; sluit/herlaad die na een toekomstige uitrol. Er wordt geen uitrol uitgevoerd in deze opdracht.

## Bestaande saves en regels

Sleutel `rekenhuis_v1`, schema 4 en bestaande migraties 1 → 2 → 3 → 4 blijven bestaan. Oude bonnen zonder `answerEventIds` blijven geldig; nieuwe bonnen bewaren ook de tien antwoordgebeurtenis-ID's. Unieke sessies, resultaat-ID's en nieuwe antwoord-ID's worden gecontroleerd. Bestaande historische bonnen voor ooit afgebroken reeksen blijven behouden; nieuwe afgebroken reeksen worden geweigerd.

Save-import neemt huis, meubels, uitgaven, boosters en ontwerp uit de gekozen save over, maar verenigt de beloningsgeschiedenis met de al aanwezige geldige lokale geschiedenis. Ontbrekende lokale bonnen en eerste feiten blijven behouden; verdiende munten en saldo worden daarmee aangevuld. Tegenstrijdige bonnen worden geweigerd vóór schrijven. Daarom is een oudere save niet meer exact terugspoelen van het aantal reeds verdiende munten. Import blijft een backupfunctie, geen cryptografische controle van aankopen of boosters.

De regels blijven: goed onder/op/boven niveau 1/2/3 munten; fout 0; tien afgerond +5; alles goed +5; eerste beheersing +20. Boosters vermenigvuldigen alleen goede passende/hogere antwoorden en worden per geschikte afgeronde reeks verbruikt. Bij 0/5/10 passende goede antwoorden zonder booster verdient de leerling **5/15/30 munten**. Een volledig foute reeks krijgt dus nog steeds de bestaande afrondingsbonus; dit is geen nieuwe beloningsregel. Alleen het belonen van onafgemaakte reeksen is op expliciet verzoek geblokkeerd.

## Afzonderlijk gemelde blokkerende bevindingen

- De bestaande `reward()` betaalde ook afgebroken reeksen. Nu weigert de beloningsengine deze vóór enige mutatie.
- De bestaande UI kon “verwerkt” melden nadat opslaan faalde. Beloning en import worden nu pas succesvol gemeld na bevestigde opslag; een mislukte import vervangt de geopende staat niet.
- De eerdere Rekenlab-overdracht documenteert verkeerd `.mjs`-MIME op de productiehost. Ook Rekenhuis gebruikte rechtstreeks `.mjs`. Daarom is dezelfde deterministische `.js`-browserdistributie toegevoegd, met dezelfde relatieve imports en zonder inhoudelijke wijziging aan illustraties, meubels, catalogus of generatoren. De leerlingroute is getest met opzettelijk fout `.mjs`-MIME. Geen Plesk-aanpassing of serverbouwstap nodig.

## Bestanden

| Bestanden | Wijziging |
| --- | --- |
| `rekenlab/app.mjs`, `index.html`, nieuw `delivery.mjs` | Resultaatstatus, ontvangstbevestiging, opnieuw aanbieden en de twee leerlingknoppen; transport zonder saldotoegang |
| `rekenlab/browser/app.js`, `browser/delivery.js` | Gegenereerde spiegel van de bron; bestaande bouwscript ongewijzigd |
| `rekenhuis/results.mjs` | Begrensde en robuuste contractvalidatie, inclusief dubbele gebeurtenissen |
| `rekenhuis/rewards.mjs` | Alleen voltooide reeksen; blijvende antwoord-ID's naast de bestaande sessie- en beheersingsontdubbeling |
| `rekenhuis/storage.mjs` | Compatibele validatie van de aanvullende bonmetadata |
| Nieuw `rekenhuis/transactions.mjs` | Exclusieve lokale opslagtransacties, idempotente ontvangst en behoud van beloningsgeschiedenis bij import |
| Nieuw `rekenhuis/ontvangst.html`, `ontvangst.mjs` | Zelfstandige lokale Rekenhuis-ontvanger en ontvangstbevestiging |
| `rekenhuis/app.mjs`, `house-ui.mjs`, `estate-ui.mjs` | Alle schrijvers wachten op dezelfde opslagtransactie; save-import en bestaande bediening blijven geïntegreerd |
| `rekenhuis/index.html`, nieuw `bronnen/rekenhuis/bouw-browser.py`, `rekenhuis/browser/*.js` | Productiegeschikte gegenereerde browserentry en modules; alleen commentaar en importextensies verschillen van de bronnen |
| Model-/browsertests en `.github/workflows/rekenhuis.yml` | Nieuwe 5A-groepen; bestaande UI-tests wachten op de asynchrone opslagbevestiging; CI controleert beide distributies en de leerlingroute |
| Deze overdracht, testlog en `rekenhuis-fase5a-beelden/` | Controleerbare route, bewijs en beperkingen |

`session.mjs`, `adaptive.mjs`, `review.mjs`, `recovery.mjs`, de corrector en alle generatoren zijn inhoudelijk ongewijzigd. Er zijn geen tuinillustraties, meubels, bronassets of prijzen gewijzigd. Gedeelde sitebestanden en algemene testtools zijn ongewijzigd.

## Testen

De uitvoer vóór en na het opnemen van PR #81 staat gescheiden in [rekenhuis-fase5a-tests.txt](rekenhuis-fase5a-tests.txt). De gerichte browserproef gebruikt de daadwerkelijke browser-.js, echte worker, HTTP, eerste antwoorden, hints en verbeteringen. Antwoorden komen uitsluitend in de test uit het bestaande interne model; de leerlinginterface krijgt geen antwoordmodel.

| Controle | Eindresultaat |
| --- | --- |
| Rekenhuis-model | **60/60** groepen, inclusief zeven nieuwe 5A-groepen, 99 bestaande muntcombinaties, boosters en oude saves |
| Rekenlab-model | **122/122** groepen; bestaande corrector, adaptatie, G1/G2/G3, historische generatoren en herstel blijven slagen |
| Nieuwe leerlingroute | **18/18** volledige combinaties: Chromium/WebKit × 390/768/1280 px × 0/5/10 goed; bovendien zes echte reeksen per browser voor eerste/herhaalde beheersing |
| Fout- en replayroutes | Beide browsers: incomplete reeks, quota, ontbrekende locks, beschadigde opslag, opnieuw aanbieden, transporttimeout, verkeerde origin/source, meerdere tabs en twee gelijktijdige ontvangers geslaagd |
| Bestaand Rekenhuis | Volledige browserproef fase 1–4/4B/4C/4D geslaagd, inclusief muis, touch, pinch, toetsenbord, wereld-/prijsbehoud en save-/resultaatimport |
| Bestaand Rekenlab | Snelle browserroutes plus 60 aanvullende 1b-gevallen en gerichte feedbackproef geslaagd |
| Algemene sitecontrole | **63 pagina's** op 390/1280 px in orde; uitsluitend de twee in AGENTS.md bekende Schakelingenlab-scrollwaarschuwingen |
| Statische controles | **79 HTML-bestanden**, beide browserdistributies, getallenbron-/distributiecontrole en `git diff --check` in orde |

Beelden: [resultaat op telefoon](rekenhuis-fase5a-beelden/resultaat-10-390.png), [tablet](rekenhuis-fase5a-beelden/resultaat-10-768.png), [desktop](rekenhuis-fase5a-beelden/resultaat-10-1280.png) en [zichtbare opslagfout zonder munten](rekenhuis-fase5a-beelden/opslagfout-quota.png). De telefoonscreenshot is visueel bekeken; de twee routeknoppen zijn leesbaar, raakbaar en zonder horizontale overloop.

Reproduceerbaar vanaf repositoryroot (Node, Python en Playwright zijn uitsluitend ontwikkelgereedschap):

```sh
python3 tools/controleer.py
python3 bronnen/rekenhuis/bouw-browser.py --check
python3 bronnen/rekenlab/bouw-browser.py --check
python3 bronnen/rekenlab/bouwronde1a/bouw.py --check
node bronnen/rekenhuis/tests/model.test.mjs
node bronnen/rekenlab/tests/model.test.mjs
node bronnen/rekenhuis/tests/browser.cjs
node bronnen/rekenhuis/tests/browser-phase5a.cjs
REKENHUIS_WEBKIT=1 node bronnen/rekenhuis/tests/browser-phase5a.cjs
REKENLAB_QUICK=1 node bronnen/rekenlab/tests/browser.cjs
python3 bronnen/rekenlab/tests/browser-feedback.py
node bronnen/rekenlab/tests/browser-language.cjs
python3 tools/browsertest.py
```

Optioneel `REKENHUIS_BROWSER`/`REKENLAB_BROWSER` voor een bestaande Chromiumbinary en `PYTHON=python3`. De lokale algemene browsertest gebruikt een externe runner die alleen de Chromiumbinary kiest; `tools/` is niet gewijzigd. Voor WebKit zijn de browser en ontbrekende Linux-bibliotheken in `/tmp` geplaatst en is alleen de tijdelijke browserwrapper aangepast. Geen van deze omgevingshulpmiddelen komt in de website.

De brede oude 407-combinaties-UI-matrix van Rekenlab is niet volledig herhaald; wel de bestaande snelle route-/herstelproef, 60 aanvullende 1b-gevallen, de nieuwe eind-tot-eindroute en alle 122 modelgroepen. Geen fysieke iPhone/iPad, iOS Safari/Chrome, andere fysieke tablet, schermlezer- of klassentest. WebKit en touch emuleren browsergedrag en breedtes, geen echte apparaten. Die apparaat-/leerlingproef blijft onderdeel van de beoordeling, evenals de motivatie van de bestaande muntbalans.
