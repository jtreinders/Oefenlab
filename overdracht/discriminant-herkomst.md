# Herkomst van de discriminant — 25 oktober 2026

Basis: actuele `main`, commit `cf158da643f9fe5eb64806d8d5d822c5049cf8ff`.
Afzonderlijke branch `codex/herkomst-discriminant`. Niet mergen of publiceren.

## Wijziging

- `site/wiskunde/kwadratische-vergelijkingen/uitleg.js`: onder de bestaande uitleg
  van Discriminant staat een standaard ingeklapt HTML-`details` met de titel
  **Waar komt de discriminant vandaan?** De bestaande tekst, voorbeelden en
  oefeningen blijven intact. Zes genummerde stappen leiden via kwadraat afsplitsen
  tot D en de abc-formule. De tekst verbindt het teken van D met snijden of raken
  van de x-as.
- `site/wiskunde/kwadratische-vergelijkingen/index.html`: de bestaande
  formulemodule laadt vóór de uitleg, zodat ook de bewijsvergelijkingen
  `KwadratischeFormule.vergelijking` gebruiken. Twee lokale stijlregels houden
  de formules leesbaar en geven de lijst op mobiel voldoende ruimte. De bestaande
  focusstijl voor `summary` blijft van toepassing.
- `bronnen/kwadratische-vergelijkingen/discriminant-bewijs-browser.py`: een
  gerichte regressietest voor de nieuwe verdieping, toetsenbordbediening,
  toegankelijkheidsboom, schermbreedtes en behoud van de bestaande oefeningen.

Geen nieuwe bibliotheken, externe verzoeken of wijzigingen aan gedeelde bestanden.

## Onafhankelijke wiskundecontrole

De algebra is los van de rekenmodule gecontroleerd met SymPy 1.14:

- Uitwerken van `(x + p)²` en delen van de algemene vergelijking door a.
- Gelijknamig maken: `−c/a + b²/(4a²) = (b² − 4ac)/(4a²)`.
- Identiteit:
  `(x + b/(2a))² − D/(4a²) = (ax² + bx + c)/a`.
- Terugsubstitutie van beide abc-uitkomsten in `ax² + bx + c` geeft nul.
- `√(4a²) = 2|a|` voor positieve én negatieve a.
- In 486 exacte gevallen (`a ∈ {−3, −1, −1/2, 1/2, 1, 3}`, b en c van −4
  tot en met 4) is de reële oplossingsverzameling onafhankelijk bepaald. Het
  aantal klopt met het teken van D. Voor D ≥ 0 geven worteltrekken met `2|a|`
  en de abc-formule met `2a` precies dezelfde oplossingen.

Didactische controle: alle delingen gebruiken a ≠ 0; kwadraat aanvullen gebeurt
aan beide kanten; 4a² is strikt positief; elke verschoven waarde u geeft één x.
Bij D = 0 worden samenvallende oplossingen één keer geteld. Bij negatieve a
verwisselt het extra minteken uitsluitend de twee wortelkeuzes. Alle gebruikte
bewerkingen behouden de volledige oplossingsverzameling.

## Browsercontrole

Uitvoeren vanuit de repositoryroot met Python Playwright en Chromium:

```sh
python3 bronnen/kwadratische-vergelijkingen/discriminant-bewijs-browser.py
node --test bronnen/kwadratische-vergelijkingen/*.test.cjs
python3 bronnen/kwadratische-vergelijkingen/browser.py
python3 tools/controleer.py
python3 tools/browsertest.py
```

Deze omgeving gebruikt de aanwezige `/usr/bin/chromium` via een tijdelijke
Playwright-browsermap buiten de repository. De app heeft geen installatie nodig.

- Nieuwe gerichte test: geslaagd op **390 en 1280 px**. Standaard ingeklapt;
  Enter opent, spatie sluit; focusrand 3 px. De toegankelijkheidsboom bevat
  de titel en bij openen de zes koppen en alle leestekst; gesloten inhoud
  verdwijnt uit die boom. Geen horizontale overloop, ook niet binnen formules.
  Geen consolefouten, ontbrekende bestanden of externe verzoeken. De bestaande
  drie voorbeelden staan nog boven het bewijs en de discriminantoefening werkt.
- Schermafbeeldingen van beide breedtes visueel bekeken: formules en tekst zijn
  leesbaar. De bestaande schuine breukstreep, haakjes, machten en worteltekens
  sluiten aan op de rest van het lab.
- Bestaande Node-regressies: alle **8 testbestanden** geslaagd.
- Bestaande lab-browsertest: geslaagd op **390, 768, 1280 en 1920 px**.
  Onderwerpnavigatie, oefeningen, hints, score, opslag en geblokkeerde opslag,
  grafieken, toetsenbordbediening en behoud bij wisselen gecontroleerd.
  De integratietest doorloopt 7.000 opgaven met 14.018 parseraanroepen.
  Ook de notatiecontrole slaagt op 390 en 1280 px (1.779 scans per breedte).
- Repositorycontrole: **105 HTML-bestanden, alles in orde**.
- Volledige site-browsertest: exitcode 0, **88 pagina's in orde**. Alleen de
  twee al bekende waarschuwingen voor horizontale overloop in Schakelingenlab
  en het practicum op 390 px; deze bestanden zijn niet gewijzigd.

Een echte schermlezer (zoals NVDA of VoiceOver), Safari en fysieke mobiele
apparaten zijn niet getest. De toegankelijkheidscontrole betreft native HTML,
toetsenbordbediening en de Chromium-toegankelijkheidsboom; dit is geen volledige
WCAG-audit.
