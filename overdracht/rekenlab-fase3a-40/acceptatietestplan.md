# Acceptatietestplan — 40 vaardigheden, generator 2.4.0

Basis main `3e9ecbb2e16bd54dfbadf45624a9c1568e8dc739`, 25 oktober 2026. Opdracht: het bestaande acceptatiepakket bijwerken en testen voor 40 vaardigheden. De 36 bestaande doelen blijven behouden; aanvullend rk.v.001–004. Geen productcode, generators, drempels, historie, beloningsregels, workflows of gedeelde bestanden wijzigen.

## Afbakening en bewijs

| Controle | Methode | Acceptatie-eis |
|---|---|---|
| Gesloten versiecohort | Registry vergelijken met de bevroren v2.3-cohort plus exact vier verhoudings-IDs | 36 + 4 = 40, acht decimale IDs behouden, nieuwe sessie 2.4.0; onbekende latere uitbreiding stopt de test |
| Vijf profielen per doel | 30 zelfstandig juist; 20 juist met hints vanaf tier 3; eerst 3 fout dan 27 juist; snelle route met 10 juiste vanaf tier 3; 20 fout vanaf tier 4 | Juiste promotie/ondersteuning; plafond 5; geholpen antwoorden geen promotie of zelfstandige beheersing |
| Opslag/herstel | Iedere hint herstellen; elke vijf antwoorden serialiseren en herstellen; dubbele indiening vergelijken | Hintstatus, vraag en eerste antwoord behouden; geen dubbele verwerking |
| Voorkennis | Doel/fallback controleren; expliciete b.add→b.equivalent-route | Alleen passende eigen route; twee zelfstandige successen en terug naar doel; verhoudingsfout creëert geen externe voorkennisdiagnose |
| Gemengde selectie | 120 antwoorden over twaalf reeksen, alle 40 geselecteerd; fouten, hints en herstel | Alle 40 blijven bereikbaar, iedere rij blijft bij één primaire vaardigheid |
| Correctheid en inhoud | Alle varianten × vijf tiers × vijf seeds met onafhankelijke orakels | 2.475 juiste antwoorden geaccepteerd; ongeldige invoer afgewezen; feedback/hint aanwezig |
| Antwoordvorm verhoudingen | Referentie-/gelijkwaardigheidskeuzes, tabellen met één/twee vakken, eenheidswaarde met twee velden | Alleen een eindantwoord bij rk.v.004 is onvoldoende; rijvolgorde, factoren en eenheden expliciet |
| Taal en hints | 495 voorbeelden bewaren, alle 40 verhoudingsvoorbeelden handmatig lezen, bestaande D01–D05 opnieuw aan actuele voorbeelden toetsen | Rekenen, vraag, vorm en feedback scheiden; nieuwe inhoudelijke bevindingen als voorstel registreren |
| Historische voortgang | Volledige bestaande modellen/fixtures | 1.0–2.3 replay en actieve saves behouden; 227.500 2.3-vragen / 36 saves naast eerdere 492.500 historische vragen |
| Browser | Verhoudingen en decimalen in Chromium/WebKit, 375/390/430/1280; brede bestaande browsermatrix | Alle actuele 40 doelen samen bereikbaar; komma/breuk, getallenlijn, toetsenbord, touch, MIME, export/import en hervatten |
| Rekenhuis | Echte 5B-keten plus verhoudings- en decimalenreeksen; 5G-migratie/album/tabs | Munten één keer, bevestigde opslag, historische voortgang behouden, XP/setclaims en permanente bonus niet dubbel; previewartikelen blijven toekomstig |
| Permanente bonus / opslag | Bestaande bonusbrowser en schema-1–5-fixtures naar schema 6; echte tabbladen, quota, gesloten tab vóór/na write | Factor/restketen één keer, geen nabetaling op oude bonnen, oorspronkelijk bezit en saldo behouden, onbekende/vertakte toestand weigeren |
| Productie | 97 HTML/CSS/JS-bestanden op publieke host vergelijken met de geteste checkout | Alle bestanden gelijk vóór een publieke proef met 40 vaardigheden; een verwachte oudere deployment is OPEN/NO-GO voor die proef, geen PASS |
| Echte leerlingproef | Vijf anonieme proefplaatsen volgens docentprotocol | Zeven meetpunten plus nieuwe taakobservaties; geen persoonsgegevens of apptelemetrie toevoegen |

Tiers zijn vaardigheidsspecifieke complexiteit, geen leerjaar of officiële 1F/2F-norm. De snelle vmbo-route begint synthetisch op tier 3 en is geen nieuwe plaatsingstoets. Een geautomatiseerd juist antwoord simuleert geen echte rekentijd of strategie. De standaard profiel-fout `onjuist` toetst routering; specifieke misvattingen worden daarnaast door de bestaande regressies onderzocht.

## Uitvoeren

Vanuit repositoryroot, met Node, Python en Playwright buiten de repository geïnstalleerd:

```sh
node bronnen/rekenlab/fase3a/acceptatie.mjs
node --test --test-isolation=none bronnen/rekenlab/tests/model.test.mjs
node --test --test-isolation=none bronnen/rekenhuis/tests/model.test.mjs
python3 bronnen/rekenlab/bouwronde1a/bouw.py --check
python3 bronnen/rekenlab/bouw-browser.py --check
python3 bronnen/rekenhuis/bouw-browser.py --check
REKENLAB_BROWSER=/usr/bin/chromium REKENLAB_ENGINE=chromium node bronnen/rekenlab/tests/browser-ratios.cjs
REKENLAB_BROWSER=/usr/bin/chromium REKENLAB_ENGINE=chromium node bronnen/rekenlab/tests/browser-decimals.cjs
REKENLAB_BROWSER=/usr/bin/chromium node bronnen/rekenlab/tests/browser.cjs
REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser-phase5b.cjs
REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser-phase5g.cjs
REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser-permanent-bonus.cjs
python3 tools/controleer.py
python3 tools/browsertest.py
python3 bronnen/rekenlab/fase3a/productiecontrole.py
git diff --check
```

`--test-isolation=none` is hier een Node-24-optie voor volledige individuele rapportage; Node 20 kan de bestaande `node --test ...`-opdrachten gebruiken. Laat `REKENLAB_ENGINE` weg voor beide geïnstalleerde engines, of kies `webkit` voor een afzonderlijke run. Pas browserpaden aan de machine aan. Voer ratio/decimalen/language-tests met dezelfde poort niet tegelijk uit. `REKENLAB_PORT` biedt een andere poort waar ondersteund. Een beperkte `REKENLAB_WIDTHS`-run vervangt nooit de volledige matrix.

De acceptatie schrijft uitsluitend nieuwe controlebestanden onder `overdracht/rekenlab-fase3a-40/`. De productiecontrole heeft optioneel `--output <pad>` en retourneert exitcode 1 bij afwijking; boek dit niet als geslaagd omdat de oude versie bewust nog online staat. Deel geen echte leerlingexports in GitHub. Het oude verslag blijft intact onder `overdracht/rekenlab-fase3a/`.

De bestaande CI-workflows zijn ongewijzigd. De modelverzamelaar omvat verhoudingen; de bestaande language-browserroute roept de verhoudingstest aan. De losse fase-3A-acceptatie en decimalensuite worden ook expliciet lokaal uitgevoerd. De definitieve PR-checkstatus staat bij de nieuwe PR; een concept-PR start geen volledige CI.
