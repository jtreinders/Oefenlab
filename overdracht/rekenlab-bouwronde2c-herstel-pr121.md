# Herstel GitHub-check PR #121 — opslagproeven 5B

Werkkaart: **Ter controle**. 23 oktober 2026. Bestaande branch
`codex/rekenlab-bouwronde-2c`; geen tweede integratie-PR, merge of publicatie.
Aanleiding: [run 40005094518, job 120590875464](https://github.com/jtreinders/Oefenlab/actions/runs/40005094518/job/120590875464),
workflow **Rekenhuis en echte Rekenlab-koppeling 5A–5B**.

## Vastgestelde oorzaak

Dit is een blokkade in de **lokale webserver van de browsertest**, geen
productiefout in de beloning, geen onjuiste verwachting van 30 munten en geen
reden om de time-out te verhogen.

`browser-phase5b.cjs` start `python -m http.server` met standaard gepipete
stdout/stderr. De test leest stdout voor het poortnummer, maar las stderr niet.
Python schrijft elk HTTP-toegangslog naar stderr. Zodra de ongelezen uitvoerbuffer
vol raakt, blokkeert de Python-server in die logschrijfoperatie en kan de
ontvangerpagina niet meer worden afgeleverd. Rekenlab ontvangt dan geen
`rekenhuis:ready:v1` of ontvangstbon. Ook een retry blijft op dezelfde geblokkeerde
server wachten. De transportmelding is daarom terecht; er worden geen munten
onbevestigd toegekend.

De CI gebruikt **Node 20.20.2**, **Playwright 1.47.0** en **Chromium 129.0.6668.29**.
De eerdere lokale Node 24-proeven maskeerden dit: de standaard streambuffer is
daar 65.536 bytes, tegenover 16.384 in Node 20. De uitgebreide app laadt 41
browsermodules in plaats van 26, wat meer HTTP-loguitvoer oplevert.

## Reproductie en oorzakelijk bewijs vóór correctie

De oorspronkelijke test is met dezelfde Node/Playwright/Chromium-versies als de
CI uitgevoerd, met uitsluitend observatie na de mislukte retry. Eerst slagen de
drie volledige leerlingroutes en `blocked`; daarna faalt `silent` precies bij
`#reward-retry` → wachten op “Beloning verwerkt en opgeslagen”.

Bij de fout:

- Status: **Beloning niet bevestigd. Rekenhuis heeft de overdracht nog niet bevestigd. Probeer het opnieuw.**
- Geen ready-bericht of ontvangstbevestiging voor die poging.
- Geen Rekenhuis-opslag en geen bon.
- Geen vastgehouden of wachtende Web Locks.
- De ongelezen serverstream bevat **16.504 bytes**.

In dezelfde vastgelopen test is vervolgens **alleen `server.stderr.resume()`**
aangeroepen. Zonder herladen of wijziging van app, transport, ontvanger, resultaat
of muntregels slaagt de volgende retry: ontvangstbevestiging `ok:true`, één bon,
30 verdiende munten en saldo 55. De resterende `readback`-proef slaagt daarna ook.
Dit onderscheidt serverblokkade van een vastgelopen transactie of opslagfout.

## Minimale correctie en uitgebreid bewijs

Alleen `bronnen/rekenhuis/tests/browser-phase5b.cjs` is functioneel aangepast:

- De test leest server-stderr continu uit en bewaart alleen de laatste 4.000 tekens
  voor foutdiagnostiek. De buffer kan niet meer onbeperkt vollopen.
- De opslagproeven zijn afzonderlijk uitvoerbaar met `REKENHUIS_STORAGE_ONLY=1`
  en `REKENHUIS_STORAGE_MODES=blocked`, `silent` of `readback`. Zonder parameters
  blijft de volledige bestaande test draaien.
- Elke mislukte poging, retry en herlading registreert de zichtbare status,
  browserfouten, echte ontvangstbevestiging, feitelijke opgeslagen saldo/bonnen en
  Web Locks. De opslag wordt voor diagnose via de oorspronkelijke getter gelezen,
  zodat de geïnjecteerde leesfout het bewijs niet verbergt.
- De proef controleert na een retry ook herladen en vergelijkt de volledige
  opgeslagen toestand. Het uitschakelen van de geïnjecteerde fout wordt daarvoor
  in een afzonderlijke testinstelling in sessionStorage onthouden. Er wordt geen
  leerlingvoortgang of beloningsresultaat gefabriceerd.

De controles op correcte eerste antwoorden, bevestigde opslag, één bon en juiste
muntbedragen blijven staan. De 12 seconden van het transport en 30 seconden van
de browserverwachting zijn niet aangepast.

`app.mjs`, `delivery.mjs`, `ontvangst.mjs` en `transactions.mjs` zijn gecontroleerd
en blijven ongewijzigd: alleen een geldige bevestiging geeft succes; de ontvanger
controleert origin/source, verwerkt onder één Web Lock, leest de opslag terug en
herkent een al verwerkte sessie. De 36 vaardigheden, versie 2.3.0, historische
sessies, G1/G2/G3 en resultaatcontract 1.0 zijn niet aangepast.

## Opslagscenario’s na correctie

| Scenario | Mislukte poging | Retry | Herladen |
| --- | --- | --- | --- |
| blocked | foutbevestiging, geen opslag/bon | ok, 30 munten, saldo 55, één bon | al verwerkt, saldo 55, één bon |
| silent | foutbevestiging na controle van de write, geen opslag/bon | ok, 30 munten, saldo 55, één bon | al verwerkt, saldo 55, één bon |
| readback | foutbevestiging; write was gelukt: saldo 55, één bon | ok, al verwerkt; geen extra betaling | al verwerkt, saldo 55, één bon |

Alleen een werkelijk afgeronde reeks van tien wordt gebruikt. Geen browserfouten
bij de geslaagde opslagproeven. De volledige ruwe diagnostiek en testuitvoer staan
in [het hersteltestrapport](../bronnen/rekenlab/bouwronde2c/herstel-pr121-testresultaten.txt).

## Herhaalde controles

Alle onderstaande controles zijn na de correctie opnieuw uitgevoerd en geslaagd:

| Controle | Uitslag |
| --- | --- |
| Opslagscenario’s afzonderlijk (`REKENHUIS_STORAGE_ONLY=1`, `REKENHUIS_STORAGE_MODES=blocked/silent/readback`) | 3/3; per geval mislukte poging, retry en herladen gecontroleerd |
| Opslagscenario’s gecombineerd (`REKENHUIS_STORAGE_ONLY=1`) | 3/3, dezelfde volgorde als CI |
| `node bronnen/rekenhuis/tests/browser.cjs` | Volledige suite geslaagd: 390/768/1280 px, touch/muis/toetsenbord, huis, tuin, bouwfasen, migratie en export/import |
| `node bronnen/rekenhuis/tests/browser-phase5a.cjs` | Volledige suite geslaagd: echte 0/5/10-reeksen op drie breedtes, eerste bonus, opslagfouten, meerdere tabbladen, transport en gelijktijdige ontvangers |
| `node bronnen/rekenhuis/tests/browser-phase5b.cjs` | Volledige suite geslaagd: 3 leerlingroutes met elk 20 zichtbare sommen plus alle 3 opslagscenario’s met retry/herladen |
| `node --test bronnen/rekenhuis/tests/model.test.mjs` | **60/60**, Node 20.20.2 |
| `node --test bronnen/rekenlab/tests/model.test.mjs` | **200/200**, Node 20.20.2; inclusief historische replay van 492.500 vragen, 36 vaardigheden en G1/G2/G3 |
| `node bronnen/rekenlab/tests/browser-mobile.cjs` | **8/8** scherm/engine-combinaties, Chromium/WebKit op 375/390/430/1280; echte reeksen, herstel, export en MIME-proeven |
| Rekenhuis-browserbouw `--check` | 33 modules in orde |
| Rekenlab-browserbouw `--check` | 41 modules in orde |
| Rekenlab-bronbouw `--check` | 23 bronspiegels in orde |
| `python3 tools/controleer.py` | 85 HTML-bestanden, alles in orde |
| `git diff --check` | Geen fouten |

De Rekenhuis-browserketen is uitgevoerd met exact de Node/Playwright/Chromium-
versies van CI. De aanvullende mobiele Rekenlab-proef gebruikt Node 24.19.0,
systeem-Chromium 154 en Playwright-WebKit 26.0 (dezelfde werkende lokale
browseromgeving als de integratieproef).

De verplichte GitHub-checks worden op dezelfde PR opnieuw gestart en afzonderlijk
gevolgd. Hun einduitslag wordt bij de PR vermeld; er wordt niet gemergd of gepubliceerd.
