# Tests — integratie Kwadratische vergelijkingenlab

Uitgangspunt: PR #147, commit `f20dc23e59c28f5a46ab41aec876c9aac1b955bb`. Testbranch: `test/kwadratische-integratie-exact`. Resultaten: 24 oktober 2026.

## Reproduceren

Vanuit de repository:

```sh
node bronnen/kwadratische-vergelijkingen/rekenen.test.cjs
python3 bronnen/kwadratische-vergelijkingen/browser.py
python3 tools/controleer.py
python3 tools/browsertest.py
```

Browsertests vereisen Python Playwright en Chromium (`python3 -m playwright install chromium`). De tests starten zelf een lokale HTTP-server. In deze omgeving is Chromium geïnstalleerd met `PLAYWRIGHT_BROWSERS_PATH=/workspace/.playwright`; zet die variabele ook bij beide browsercommando’s. Lokale server/browserprocessen vereisen hier uitvoering buiten de standaard sandbox. De app zelf krijgt geen afhankelijkheid of bouwstap.

## Dekking

- **Node, seed 144:** 1.000 opgaven per bestaande categorie (7.000 totaal). De getoonde vergelijking wordt onafhankelijk op vijf x-waarden geëvalueerd en vergeleken met a/b/c. Substitutie van alle wortels, variatie, hints aanwezig, legacy rekencontrole én exacte parser met omgekeerde `geheel/1`-antwoorden en foute antwoorden.
- **Browser, seed 147:** nogmaals 1.000 opgaven per categorie, via de echte Controleer-eventhandler. De exacte API wordt onderschept om elke aanroep en modus te controleren; de oude numerieke check gooit bij gebruik een fout. Juiste antwoorden met `/1`, herhaalde controle en score per opgave worden gecontroleerd. De log toont 14.018 parseraanroepen: 7.000 opgaven tweemaal, vier extra exacte fixtures en veertien overige geldige controles in de massatest.
- **Rekenniveau:** nul/één/twee reële oplossingen, D<0/=0/>0, negatieve a, nul, negatieve/gehele/gebroken oplossingen en exacte irrationale wortels. Equivalente breuken en wortels, volgorde, dubbele antwoorden, verkeerde antwoorden en apart afgeronde modus. Ongeldige en niet-ondersteunde parsernotaties hebben regressietests.
- **Browserfixtures:** `2x²+x−1=0`, `4x²+4x+1=0`, `x²−2=0`, `x²−x−1=0`, met breuken en equivalente wortelvormen via Controleer. Dit zijn testfixtures; de generatoren zijn niet veranderd.
- **Score:** zelfstandig, Hint, fout gevolgd door herstel, ongeldige invoer, Opnieuw vóór/na controle, hulp na afronden, herhaalde controle en Volgende. Iedere opgave telt hoogstens eenmaal als beoordeeld en eenmaal als goed.
- **Werkvormen:** onvolledige exacte invoer, opgave, hulphistorie, feedback, voortgang en zelf gekozen a/b/c blijven behouden bij wisselen door alle drie de werkvormen. Herladen bewaart totalen; geblokkeerde localStorage veroorzaakt geen fout.
- **Validatie en toegang:** leeg, deling door nul, ontbrekend haakje, ±, decimaal, x=, wortel van breuk, wortel in noemer en HTML-invoer. Specifieke feedback, focus naar eerste fout en `aria-invalid` teruggezet bij Opnieuw. Tab, Enter, spatie, selecteren met pijltjestoetsen en Escape getest.
- **390/768/1280/1920 px:** alle werkvormen zonder horizontale overloop; geen consolefouten, ontbrekende bestanden of externe verzoeken. Terug-link aanwezig. Tijdelijke screenshots in `/tmp/kwadratische-<breedte>.png`.

## Resultaten

- Node: **7/7 tests geslaagd**, inclusief 7.000 gegenereerde opgaven.
- Repositorycontrole: **97 HTML-bestanden; alles in orde**.
- Gerichte Chromium-browsertest: **geslaagd op 390, 768, 1280 en 1920 px**, inclusief 7.000 opgaven via Controleer, 14.018 geregistreerde exacte parseraanroepen, scorepaden, tabwissels, toetsenbordbediening, invoervalidatie en geblokkeerde opslag. Geen consolefouten, externe verzoeken, 404 of horizontale overloop.
- Volledige repository-browsertest: **exitcode 0; 81 pagina’s in orde**. Twee bekende 390px-waarschuwingen: Schakelingenlab 631 px en het practicum 582 px. Dit zijn bestaande uitzonderingen uit AGENTS.md, buiten deze app; geen fouten.

## Grenzen

Geen bestaande oefengenerator levert breuken, irrationale of nul reële oplossingen. Daarom bewijzen de vaste fixtures die aparte gevallen; de massatest bewijst regressie van de bestaande categorieën. Geen nul-oplossingenbediening toegevoegd. Zie `overdracht/kwadratische-integratie-exact.md` voor de didactische controle en volledige parsergrenzen. Echte iPhone/Safari/Firefox, schermlezer, volledige contrastmeting en een lesproef met 3 vwo vallen buiten deze geautomatiseerde Chromium-controle. Niet mergen of publiceren.
