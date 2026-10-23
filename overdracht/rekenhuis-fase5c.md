# Rekenhuis fase 5C — begeleide leerlingproef

23 oktober 2026 · Werkkaart **Ter controle** · Branch `feature/rekenhuis-fase5c`.
Basis: actuele GitHub-main `9a657f3`, inclusief PR #83, #87 en de recente
Claude-/Codex-wijzigingen tot en met #107. De expliciete 5C-opdracht is het
scope-akkoord. Geen merge of publicatie uitgevoerd.

## Voorbereiding en afbakening

Gelezen: AGENTS.md, ONTWIKKELAFSPRAKEN.md, actuele Rekenlab-LEESMIJ,
taal/antwoordvormen inclusief gedeeltelijke restinvoer, technische voorbereiding
bouwronde 2a (#97), overdrachten 5A en 5B, actuele UI-/opslag-/transactiecode en
tests. De opleveringen van #83 en #87 zijn ook met `gh pr view` gelezen.
`git fetch origin` heeft de checkout vóór implementatie op actuele main gebracht.
#97 bevat alleen voorbereiding; er worden geen decimalen geactiveerd.

5A/5B blijven de basis: bevestigde overdracht, ontvangstbewijs en saldo in één
record, Web Lock en bestaande herstelroute. Geen wijzigingen aan generatoren,
adaptieve engine, prijzen, boosters, save-schema, meubels of illustraties.
De 4D-proef blijft uitsluitend via de bestaande expliciete proef-URL actief.
Gedeelde sitebestanden en workflows blijven ongewijzigd.

## Wat is veranderd

| Bestand | Doel |
| --- | --- |
| `site/wiskunde/rekenhuis/index.html` | Korte zichtbare route-uitleg, inklapbare bouwhulp en link naar de afzonderlijke docenttest. Geen startpopup. |
| `app.mjs` en gegenereerd `browser/app.js` | Laatste werkelijk ontvangen beloning en huidig saldo bij de uitleg; winkel toont het ontbrekende muntbedrag met volgende stap. Opslagfouten verwijzen naar export en docent. |
| `style.css` | Huisoverzicht krijgt op telefoon een eigen rij, zodat de knop volledig zichtbaar is. |
| Nieuw `docenttest.html`, `docenttest.mjs`, gegenereerd `browser/docenttest.js` | Afzonderlijke afvinklijst, drie observatievragen, automatisch lokale conceptopslag en JSON-export. |
| Nieuw `bronnen/rekenhuis/tests/browser-phase5c.cjs` | Nieuwe hulp, onvoldoende saldo na echte aankoop, toetsenbordplaatsing/draaien/opbergen, behoud na herladen, docentconcept en echte download, geblokkeerde docentopslag. |
| Deze overdracht, testlog en beelden | Handleiding en controlebewijs. |

De docentpagina leest of wijzigt geen leerlingopslag. Alleen
`rekenhuis_docenttest_v1` bewaart de observaties. Geen naamvelden, accounts,
tracking, externe verzoeken of gegevensverzameling. Vrije tekst vermeldt
uitdrukkelijk dat er geen herkenbare leerlinggegevens in horen.

## Handleiding docenttest

1. Open `wiskunde/rekenhuis/docenttest.html`, ook bereikbaar onder **Testlab ·
   voor de docent** in Rekenhuis. Gebruik een apart browserprofiel; wis geen
   bestaande leerlingvoortgang.
2. Open Rekenlab via de link. Laat de leerling zonder voorafgaande knopuitleg
   tien opgaven maken, het resultaat bekijken, iets kopen en plaatsen.
3. Laat ook draaien, opbergen, herladen en terugkeren naar rekenen proberen.
   Maak een tweede reeks. Bekijk of dezelfde afgeronde reeks bij herladen
   geen extra munten geeft. Vink de waargenomen stappen af.
4. Noteer begrip, hoeveelheid hulp en concrete vastlopers zonder leerlingnamen.
   De lijst hervat in dezelfde browser. Exporteer na elke proef de bevindingen
   met **Exporteer testbevindingen** en controleer het JSON-bestand bij Downloads.
   De lijst wordt niet automatisch gewist na export. Voor een volgende proef
   de vinkjes en observaties handmatig leegmaken, of een apart profiel gebruiken.
5. Bij een melding dat bewaren niet lukt: exporteer vóór sluiten. Export werkt
   ook zonder localStorage. De pagina verstuurt niets.

## Uitgevoerde controles

Zie [ruwe testuitvoer](rekenhuis-fase5c-tests.txt). Chromium op Linux;
browseremulatie van 390, 768 en 1280 pixels. Geen echte leerlingen of fysieke
apparaten gebruikt. De bestaande 5B-test berekent antwoorden uit zichtbare
sommen en gebruikt de echte worker; geen resultaatfixture of kunstmatig saldo
in die volledige routes.

- Modellen: **60/60 Rekenhuis**, **123/123 Rekenlab** geslaagd.
- 5B-route: per breedte **twee volledige reeksen** van tien, inclusief hervatten
  na herladen, resultaat, +30 munten, plant kopen (-4), plaatsen, beide apps
  herladen en terugkeren. Saldo 25 → 55 → 51 → 81; twee ontvangstbewijzen.
  Geblokkeerd lezen, genegeerde write en verloren terugleesbevestiging tonen
  geen muntensucces; retry geeft precies één betaling.
- Nieuwe 5C-proef: alle drie breedtes geslaagd. Voorwerp met toetsenbord
  geplaatst, gedraaid en opgeborgen; herladen behoudt bezit en saldo.
  Docentlijst hervat, export bevat de ingevulde waarden, leerlingopslag blijft
  identiek. Export werkt ook bij geblokkeerde opslag.
- Bron-/browserdistributies en algemene statische controle geslaagd:
  33 Rekenhuis-modules, 26 Rekenlab-modules, 10 getallenbronbestanden,
  85 HTML-bestanden. Dit zijn waarnemingen, geen vaste testnormen.

- Bestaande 5A-integratieproef geslaagd: 0/5/10 goed op alle drie breedtes,
  eerste beheersing één keer, afbreken zonder beloning, quota/locks/beschadiging,
  oude tabbladen, vreemde origin/source, timeout en twee ontvangers tegelijk.
- Volledige Rekenhuis-browserregressie fase 1–4D geslaagd, inclusief migraties,
  echte import/export, touch/pinch, toetsenbord en afzonderlijke 4D-opslag.
  Geen JS-fouten, ontbrekende bronnen of externe verzoeken.

- Volledige Rekenlab-browsermatrix geslaagd: **407 vaardigheid/niveau/variant/
  schermcombinaties** en **60 aanvullende 1b-gevallen**, alle 28 vaardigheden,
  G1/G2/G3, historische sessies, hints/verbeteren, privé-workerdata en herstel.
  Geen consolefouten, 404 of externe verzoeken. Deze brede proef gebruikt
  expliciete model-fixtures; de twee volledige leerlingreeksen hierboven doen
  dat niet.

Browser: Chromium 154.0.8037.57, Playwright 1.62.1, Linux.
Algemene sitebrowsercontrole: **69 pagina’s in orde**, geen JS-/netwerkfouten.
Uitsluitend de twee bestaande, in AGENTS.md bekende Schakelingenlab-
scrollwaarschuwingen (567 en 615 px). Geen overloopmelding voor Rekenlab,
Rekenhuis of de docentpagina. `git diff --check` geslaagd.

## Beelden en resterende aandachtspunten

[Telefoon](rekenhuis-fase5c-beelden/geplaatst-390.png),
[tablet](rekenhuis-fase5c-beelden/geplaatst-768.png),
[desktop](rekenhuis-fase5c-beelden/geplaatst-1280.png).
Ook start, opgaven, beloning, aankoop, tweede reeks, opslagfouten en docentpagina
zijn in de beeldenmap vastgelegd. Telefoonhuis, tablet-docentlijst en
desktopresultaat zijn visueel bekeken; de afgesneden telefoonknop is hersteld.

De technische proef bewijst geen begrijpelijkheid bij kinderen. Een korte
begeleide proef met leerlingen uit groep 5–8 en fysieke telefoon/tablet blijft
nodig, inclusief schermtoetsenbord en schermlezer. Alleen Chromium in deze
ronde; eerdere WebKit-resultaten zijn geen nieuwe 5C-resultaten.

Voortgang blijft lokaal: browserdata wissen, een ander apparaat/browser/origin
of oude backups kunnen lokale geschiedenis verliezen. HTTPS/localhost en Web
Locks zijn nodig voor bevestigde beloningen. Bij mislukte overdracht eerst
opnieuw aanbieden of resultaat-JSON bewaren voordat een nieuwe reeks start.
Er is geen archief van oude reeksen toegevoegd. De lokale muntadministratie is
geen fraudebestendig systeem. Voor brede zelfstandige inzet eerst de echte
leerlingobservaties beoordelen. Niet automatisch mergen of publiceren.

Herhalen vanuit repositoryroot:

```sh
python3 tools/controleer.py
python3 bronnen/rekenhuis/bouw-browser.py --check
python3 bronnen/rekenlab/bouw-browser.py --check
python3 bronnen/rekenlab/bouwronde1a/bouw.py --check
node bronnen/rekenhuis/tests/model.test.mjs
node bronnen/rekenlab/tests/model.test.mjs
REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser-phase5c.cjs
REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser-phase5b.cjs
REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser-phase5a.cjs
REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser.cjs
REKENLAB_BROWSER=/usr/bin/chromium node bronnen/rekenlab/tests/browser.cjs
python3 tools/browsertest.py
```

De algemene sitecontrole gebruikt lokaal een tijdelijke launcher die alleen de
beschikbare `/usr/bin/chromium` kiest. Geen wijziging aan `tools/`. De nieuwe
5C-test is lokaal reproduceerbaar; geen nieuwe workflow toegevoegd.
