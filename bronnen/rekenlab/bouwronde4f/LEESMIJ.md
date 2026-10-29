# Rekenlab 4F: acceptatie, historie en regressie

**Geen nieuwe actieve vaardigheden: 60 / generator 2.8.0 blijft behouden.**
[Definitieve didactische beoordeling](acceptatie.md): .001 en .010 krijgen
NO-GO voor activering met concrete, reproduceerbare blokkades. Daarom bevat deze
branch bewijs en documentatie, geen productie-integratie of versieverhoging.
Het afzonderlijke open-schattingsprototype is geleverd en gemergd in PR #289
(mergecommit `b6742b0abf2ce1763b7f4723dd3275e190a70530`). Die bronnen zijn
bytegelijk aan de geteste prototypehead; productiecode bleef ongewijzigd.

Zelfstandig uitvoeren vanaf de repositoryroot:

```sh
node --test --test-isolation=none bronnen/rekenlab/bouwronde4f/acceptatie.test.mjs
node bronnen/rekenlab/bouwronde4f/baseline-280.mjs
node bronnen/rekenlab/bouwronde4f/controleer-280.mjs
python3 bronnen/rekenlab/bouwronde4f/modelcontroles.py
REKENLAB_BROWSER=/workspace/.oefenlab-browsers/chromium-1134/chrome-linux/chrome REKENHUIS_BROWSER=/workspace/.oefenlab-browsers/chromium-1134/chrome-linux/chrome python3 bronnen/rekenlab/bouwronde4f/regressie.py
# Een losse mobiele herhaling (bewaar eerdere uitvoer eerst apart):
REKENLAB_BROWSER=/workspace/.oefenlab-browsers/chromium-1134/chrome-linux/chrome REKENHUIS_BROWSER=/workspace/.oefenlab-browsers/chromium-1134/chrome-linux/chrome python3 bronnen/rekenlab/bouwronde4f/mobiel.py
```

`baseline-280.mjs` haalt uitsluitend de vaste oorspronkelijke 2.8.0-commit uit git.
De meegeleverde baseline is vóór enige productiewijziging met `--capture` bevroren;
herhalen van capture wordt geweigerd. Zonder dat argument volgt onafhankelijke
herkomstverificatie. `controleer-280.mjs` vergelijkt actuele volledige vraagmodellen
en hervat alle zestig saves tot tien antwoorden en resultaatcontract 1.0.
Geen oude fixture of generator is bijgewerkt. Seeds 0..499 afgewisseld met grote
32-bit-seeds, vijf tiers en iedere variant: 352500 modellen, hash
`d894f294c0d35daaa241f3766b986fe71fe3bc6156b9b9f1656e7fb1461fcba2`.

De bestaande algemene browseringangen en volledige Rekenhuis-beloningstests
behouden alle oorspronkelijke gevallen en assertions. Alleen de laatste
4B-matrix draait per engine als afzonderlijke taak in de bestaande pool van twee
workers. De WebKit-startteller behoudt daarbij de oorspronkelijke sessie-IDs en
seeds. Alle overige testbytes zijn gelijk aan de oorspronkelijke main; zie de
behoudscontrole en definitieve tijd in [de overdracht](OVERDRACHT.md).
Ze omvatten Chromium/WebKit, vijf breedtes,
hints, verbeteringen, eerste antwoorden, opslag, toetsenbord en dubbele ontvangst.
De mobiele hoofdingang draait zonder andere zware suite, inclusief alle kinderen.
Geen quick-/skipmodus, kortere matrix of aangepast verwacht productieantwoord.
Een `.exit` 0 hoort bij de volledige bijbehorende log; losse PASS-regels tellen niet.
Voor de mobiele hoofdingang geldt bovendien de bestaande workflowgrens van
600 seconden. Een functioneel geslaagde maar te lange run telt daarvoor niet
als groen; ook die volledige log en tijdmeting blijven bewaard.

Browseromgeving: Node 24.19.0, Playwright 1.62.1, Chromium via `/usr/bin/chromium`,
WebKit 26.5/v2336 onder `/workspace/.oefenlab-browsers`. Ontbrekende Debian-libraries
zijn alleen lokaal uitgepakt in de browserbundle. Geen systeem-, hosting- of
workflowwijziging. `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1` slaat alleen de
pakketindexcontrole over; de echte engine is gestart. Gebruik voor de browserketen
ook `PYTHON=python3`, `REKENLAB_BROWSER=/usr/bin/chromium`,
`REKENHUIS_BROWSER=/usr/bin/chromium` en dit browserpad. Voor de aanvullende
mobiele tijdpoort gebruiken beide Chromiumvariabelen de versie uit de bestaande
workflow: `/workspace/.oefenlab-browsers/chromium-1134/chrome-linux/chrome`
(129.0.6668.29). De Python-ingangen respecteren deze expliciete variabelen.
Geen fysieke telefoon/Safari-app, schermlezer of leerlingproef geclaimd.

De oude browsertests schrijven hun screenshots op de bestaande overdrachtspaden.
`bewaar-beelden.py` bewaart die gewijzigde bestanden inclusief beide hashes onder
`resultaten/beelden/` en herstelt hun oorspronkelijke bytes. Het script weigert
bestaande wijzigingen buiten de eigen 4F-map, de twee expliciete testcontrollerwijzigingen en de bekende testbeeldpaden en hoort pas na de complete testketen te draaien.
Er is geen wijziging van navigatie, centrale corrector, Rekenhuis-economie,
historische opslag, andere labs, hosting, workflows of secrets.
