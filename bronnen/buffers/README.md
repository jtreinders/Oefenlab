# Buffers 6 vwo — integratie van aangeleverde v1.3

Dit is de bestaande applicatie, geen nieuwe implementatie vanaf nul. De eerste
integratiecommit bewaart alle bestanden uit het ZIP, inclusief acht oorspronkelijke
testbestanden. `README-aangeleverd.md` is de ongewijzigde, historisch bedoelde README.

ZIP SHA-256: `427f3208245159a3f5d8b729f3def8a220f0b16d0b82fbf9b163ae4f7169c261`.

Wijzig broncode hier. Bouw vanuit de repositoryroot:

```sh
python3 bronnen/buffers/build.py
python3 bronnen/buffers/build.py --check
node --test --test-isolation=none bronnen/buffers/*.test.mjs
```

`--test-isolation=none` is gebruikt met Node 24.19.0 om individuele testresultaten
expliciet zichtbaar te maken. Met Node 20 kan de standaard `node --test` worden
gebruikt. De gewone `--test` in deze werkomgeving rapporteerde slechts de acht
bestanden; daarom is dat resultaat niet gebruikt als bewijs voor individuele tests.

De bouwstap kopieert alleen HTML en de runtime-modules naar
`site/scheikunde/buffers/`. Tests, controlebeelden en documentatie komen niet online.
Er is geen bouwstap of installatie nodig op de webserver.

Browsertest (Playwright Python, Chromium):

```sh
python3 -m http.server 8766 --bind 127.0.0.1 --directory site
# tweede terminal:
PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium python3 bronnen/buffers/browser.py
```

Laat de executablevariabele weg wanneer Playwright zijn eigen Chromium gebruikt.
De test bewaart zes volledige screenshots en een JSON-resultaat in `controle/`.
Een gegenereerd resultaat met `passed: true` bewijst uitsluitend die uitvoering.
Zie `../../overdracht/buffers.md` voor publicatiestatus, modellen en beperkingen.
