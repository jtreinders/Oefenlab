# Bediening, niveaunamen en uitleg

16 oktober 2026. Uitgangspunt: `main` na PR #6 (`c89046b`).
Branch: `chatgpt/bediening-en-uitleg`. Er is niets live gepubliceerd.

## Wijzigingen

- De zichtbare niveaukeuzes gebruiken **vmbo basis**, **vmbo kader/TL** en
  **TL** in plaats van bb/kb, kgt en gt/tl. Dit betreft Toetslab en de
  niveaukeuze, navigatie en kaartbeschrijving van de wiskundereeksen. Havo/vwo
  en de bestaande havo-keuze blijven behouden. Interne codes, vragenbankfilters,
  deellinks en opgeslagen voortgang zijn niet hernoemd. Historische boektitels en
  overdrachtsdocumenten blijven hun oorspronkelijke benaming houden.
- De losse **Koershoekmeter** en de instrumenten bij **Vlakke figuren** gebruiken
  dezelfde SVG-schaal, windrichtingen, noordpijl, draaiknop en rode lijn. Bij
  **Driehoeken tekenen** zijn grootte-instelling, vastklikken aan/uit,
  beginstand van de rode lijn en een knop om het tekenpunt op de zelfgekozen
  rode lijn te zetten toegevoegd. Slepen, halve graden, vergrootglas en
  toetsenbordbediening blijven beschikbaar. A/D draaien de meter, Q/E de rode
  lijn; pijltjes verplaatsen. De knop voor het tekenpunt geeft geen antwoord:
  de leerling bepaalt de stand en de bestaande hoekcontrole beoordeelt die.
- Bij **Hefbomen en katrollen** begint de trekkrachtpijl op het vrije
  touwuiteinde, bij alle vier de opstellingen en gedurende het hijsen. Bij de
  losse katrol blijft de trekkracht omhoog wijzen; bij de andere opstellingen
  omlaag. De fysieke berekeningen zijn behouden.
- Bij **Hefbomen en katrollen** en **Druk** staat de huidige uitlegstap nu in
  hetzelfde kader als de tekening, in de bestaande lokale handschriftletter.
  Beeldwisselingen tussen uitlegstappen krijgen een zachte overgang. Het
  horizontaal verschuifbare diagram blijft afzonderlijk bedienbaar op mobiel.
- In de **zes labs uit de Stoffenlab-familie** staat de huidige staptekst ook
  direct bij het beeld. De geanimeerde uitleg krijgt een rustige beeldwisseling.
  In **Vergelijkingen** en **Vlakke figuren** staat het bijschrift binnen het
  afspeelkader; het algebraïsche stappenbeeld wisselt geleidelijk. In
  **Formulelab**, **Massalab** en **Reactielab** staat de actuele uitleg ook bij
  het deeltjesbeeld. De nieuwe notitie wordt verborgen buiten Uitleg.
- De nieuwe gedeelde overgangshulp verandert geen lesklokken of antwoorden,
  maakt gekloonde uitgaande SVG-beelden niet bedienbaar en verwijdert ze na de
  overgang. Bij `prefers-reduced-motion` vervalt de overgang. Bestaande
  afspeel-/pauzebediening blijft leidend. Dit is een verbetering van de genoemde
  uitlegonderdelen, geen volledige herbouw van iedere animatie in de site.
- **Verkeerslab** accepteert tot **300 km/u** bij auto en trein. Fiets en
  hardloper behouden hun eigen grenzen. De bewegende scène gebruikt nu een vaste
  afstandsschaal van 6 beeldpunten per meter: een hogere snelheid geeft een
  snellere omgevingsbeweging, en bij remmen vertraagt het beeld. Stopgrens en
  schaalbalk gebruiken dezelfde schaal. Een verre stopgrens kan daardoor eerst
  buiten beeld staan. De voertuigfiguren blijven schematisch vergroot. Het
  afstandsoverzicht na de proef blijft de volledige rit tonen. Bestaande
  remweg-, reactie- en krachtenberekeningen zijn niet gewijzigd.

## Bronnen en bestanden

De gewijzigde bouwbronnen staan onder `bronnen/druk/`, `hefbomen/`,
`verkeerslab/`, `stoffenlab/`, `toetslab/`, `vergelijkingen/` en
`vlakke-figuren/`. Hun leerlingpagina’s zijn opnieuw gebouwd. De drie
zelfstandige scheikundelabs en de losse koershoekmeter zijn zelf hun HTML-bron.

De instrumentbron is `bronnen/vlakke-figuren/koershoekmeter-instrument.js`;
de build kopieert deze naar `site/wiskunde/koershoekmeter-instrument.js`.
De overgangshulp staat in `site/gedeeld/uitleg-animatie.js`; de gewijzigde
bouwroutes nemen de bijbehorende lokale scriptverwijzing mee. Bestaande gedeelde
CSS, terug.js, Straling, publicatieworkflows en serverbestanden zijn niet gewijzigd.

## Uitgevoerde controles

- Repositorycontrole: **69 HTML-bestanden**, **31 onderdelen**, geen fouten.
- De bestaande complete browsertest is uitgevoerd met het lokaal beschikbare
  Chromium via `/usr/bin/chromium`, met uitsluitend dat uitvoerpad als
  runtime-override. **54 niet-doorverwijspagina’s** slagen op 1280 en 390 px:
  geen JavaScript-fouten, HTTP-fouten of externe verzoeken. Alleen de twee
  gedocumenteerde waarschuwingen over horizontaal scrollen in Schakelingenlab
  en het practicum blijven bestaan.
- Gerichte echte browsercontrole: dezelfde koershoekmeter in beide apps;
  slepen, draaien, vergroting, halve graden, grootte, vastklikken en het
  tekenpunt. Een juiste driehoekshoek is met echte pointerbediening getekend
  en door de app goedgekeurd, zonder de solve-helper voor die hoek.
- Katrolpijl gecontroleerd bij vier opstellingen en touwstanden 0, 0,5 en 1 m.
  Ook de nieuwe notitie in het kader en verminderde beweging zijn gecontroleerd.
- Auto en trein starten echt met 300 km/u. Hun omgeving beweegt; de fietslimiet
  blijft 60 km/u. Een DOM-test controleert bovendien dat verdubbelde snelheid
  bij gelijke tijd precies tweemaal zoveel omgevingsverplaatsing geeft.
- Druk, Gaslab en de nieuwe scheikundenotities zijn in Chromium bekeken;
  notities bij Formulelab, Massalab en Reactielab verdwijnen buiten Uitleg.
  De vier gericht gewijzigde hoofdapps hebben bij 390 px geen pagina-overloop.
- Bestaande en aanvullende DOM-tests: **Druk 6**, **Hefbomen 10** en
  **Verkeerslab 14 testgroepen** geslaagd. De historische tussentellers in de
  laatste twee scripts staan vóór de nieuwere groepen; de laatste groepen zijn
  ook daadwerkelijk uitgevoerd.
- Vergelijkingen: **888 opgaven, 100 niveau-/lesonderdelen en 26
  iframe-koppelingen** slagen in de bestaande DOM-test.
- **36 gegenereerde bestanden** zijn exact vergeleken met hun siteversies.
  Python-bronnen zijn syntactisch gecontroleerd; `git diff --check` slaagt.
  De bekende Python-waarschuwing over een escape in de oudere,
  ongewijzigde Rekenmachine-bron blijft bestaan.

Gerichte browsercontrole herhalen, na starten van een HTTP-server voor `site/`:

```sh
python3 bronnen/tests/bediening-browser.py --url http://127.0.0.1:8766 --browser /usr/bin/chromium
```

Zonder `--browser` gebruikt Playwright zijn eigen Chromium-installatie.
Schermafbeeldingen kunnen buiten de repository worden opgeslagen met
`--screenshots /tmp/bediening-beelden`. De aangepaste fysicatests blijven vanuit
de gedocumenteerde tijdelijke werkmapstructuur uitvoerbaar.

Geen volledige schermlezer- of touchtest op een fysiek digibord uitgevoerd.
De bestaande bekende uitzonderingen zijn niet als onderdeel van deze opdracht
herontworpen. Een site-ZIP bevat de inhoud van `site/` rechtstreeks aan de root,
zodat uitpakken in `/httpdocs/` geen extra `site/`-map maakt.
