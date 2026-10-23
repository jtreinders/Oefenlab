# Homepage B — releasekandidaat, 23 oktober 2026

Branch: `release/homepage-b-kandidaat-20261023`. Basis: main `89ebe1cf48c52d7b82f258ecf80f25d707c6e8a1`. Deze map bevat nieuwe lokale resultaten op de volledige checkout; oude rapporten zijn niet als nieuw bewijs gekopieerd. Geen merge of publicatie uitgevoerd.

## Wijzigingsselectie

#105 (`c71f999`, afrondingsbranch) is al volledig opgenomen in main via `0cfae86`. De homepage B, homepage-CSS, fonts, kaarten, onderwerpen, zoekfunctie, filters, geschiedenis en footer worden niet opnieuw ingebouwd. De ontbrekende code uit productiebranch `fff48dd` is gericht toegepast op de nieuwste main: echte Rekenen-catalogus, correcte teruglinks, school-/leerjaargegevens, eerlijke ontbrekend-niveaulabels, springlinkfocus en aanvullende regressies.

De documentatiebranch `3aad452` (#106) is gelezen. SEO-plannen, standaardconsolidatie en historische testmappen uit #106/#108 zijn niet meegekopieerd; zij blijven in de afzonderlijke voorstellen. De bestaande afrondingsrapporten op main zijn behouden. Latere leeromgeving-, Formulelab- en Scheidingslab-wijzigingen zijn bytegelijk aan main. Startbasis was `9a657f3`; tijdens de eindcontrole is #109 gemerged. De branch is zonder conflict naar bovenstaande eindbasis bijgewerkt en de catalogus-/bestandsvergelijking is herhaald.

## Resultaten

| Controle | Nieuw bewijs |
|---|---|
| Repository | `controlerapport.json`: 84 HTML, 37 onderdelen, 9 echte vakken; geen fouten |
| Catalogus/bestandsbehoud | `catalogusregressie.json`; `controle-behoud.cjs` vergelijkt alle oorspronkelijke registratievelden en het toegestane siteverschil met vastgepinde main |
| Homepage B | `homepage/results.json`: 24/24 controlegroepen geslaagd |
| Proef B | `proef/results.json`: 18/18 controlegroepen geslaagd |
| Afbeeldingen/bestemmingen | Alle 37 originele beelden inclusief Waterlab geladen; 40 unieke hoofd-/variantbestemmingen bereikbaar |
| Breedtes | 320, 375, 390, 414, 430, 640, 768, 940, 1024, 1280, 1920 CSS-pixels; alle vakken zonder horizontale overloop |
| Visuele controle | Screenshots in `homepage/` op alle zes gevraagde breedtes bekeken, plus desktopkaartgroep; geen overlappende labels of afgesneden bediening gezien |
| Regressies | `audit-browser.txt`, `bediening-browser.txt`, `ruimte-browser.txt`, `animatie-herstel-browser.txt`: geslaagd |
| Controleregels/syntax | `python3 bronnen/tests/audit-controles.py`, `node --check` voor homepage, niveaugegevens, terugscript en test; geslaagd |
| Volledige sitebrowsertest | `browsertest.txt`: 68 pagina’s in orde; alleen de twee bekende Schakelingenlab-overloopwaarschuwingen |
| Laatste main-wijziging #109 | `laatste-main-regressie.txt`: Scheidingslab op 390/1280px met behoud van de nieuwe leerknop |

Browser: Chromium 154.0.8037.57. Geen nieuwe pakketten geïnstalleerd. De Node-test gebruikt de al aanwezige Playwright-driver uit de Python-omgeving via een tijdelijke modulekoppeling buiten de repository. Voor `tools/browsertest.py` is alleen via een tijdelijke Python-launcher `/usr/bin/chromium` geselecteerd; de repositorytool is ongewijzigd. Die wrapper wijzigt geen testlogica of pagina-inventarisatie.

## Herhalen

Vanuit de repository, met Node/Playwright en een geïnstalleerde Chromium:

```sh
python3 tools/controleer.py --rapport overdracht/homepage-b-releasekandidaat/controlerapport.json
python3 bronnen/tests/audit-controles.py
node overdracht/homepage-b-releasekandidaat/controle-behoud.cjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

In een tweede terminal, met de server actief:

```sh
BROWSER_EXECUTABLE=/usr/bin/chromium OUTPUT_DIR=/tmp/homepage-rc node site/ontwerp/tests/homepage-b.cjs
BROWSER_EXECUTABLE=/usr/bin/chromium HOME_PATH=/ontwerp/homepage-b.html OUTPUT_DIR=/tmp/proef-rc node site/ontwerp/tests/homepage-b.cjs
python3 bronnen/tests/audit-browser.py --url http://127.0.0.1:8000 --browser /usr/bin/chromium
python3 bronnen/tests/bediening-browser.py --url http://127.0.0.1:8000 --browser /usr/bin/chromium
python3 bronnen/tests/ruimte-browser.py --url http://127.0.0.1:8000 --browser /usr/bin/chromium
python3 bronnen/tests/animatie-herstel-browser.py --url http://127.0.0.1:8000 --browser /usr/bin/chromium
python3 tools/browsertest.py
```

De laatste opdracht gebruikt normaal de door Python-Playwright geïnstalleerde Chromium. Deze omgeving heeft alleen systeem-Chromium; daarom gebruikte de uitvoering een tijdelijke wrapper rond `BrowserType.launch` om `executable_path` te zetten, daarna `runpy.run_path` op de ongewijzigde repositorytool. Alle andere controles zijn rechtstreeks uitgevoerd met de hierboven beschreven browserselectie.

## CI en publicatiegrens

Concept-PR blijft concept. De bestaande workflows slaan hun jobs bij een draft over; dat is geen groene CI-validatie van de releasecommit. Er zijn geen workflows gewijzigd, geen publicatieworkflows gestart en geen bestaande PR’s aangepast of gesloten. De exacte PR/CI-eindstand wordt in de PR-beschrijving en oplevering vermeld.

Open: echte iPhone/Safari, Android, andere browserengine, schermlezer, echte browserzoom en docent-/leerlingacceptatie. De Chromium-touch/landscape- en breedtetests vervangen deze controles niet. Hosting is niet opnieuw onderzocht of gepubliceerd; de lokale Waterlab-beeldtest is groen. Twee bekende mobiele overloopwaarschuwingen van individuele Schakelingenlab-pagina’s blijven buiten de homepagewijziging. Expliciete toestemming blijft vereist voor merge en publicatie.
